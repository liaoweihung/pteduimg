"""Tests for scripts/project_change_tracker.py."""
from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "project_change_tracker", ROOT / "scripts/project_change_tracker.py"
)
tracker = importlib.util.module_from_spec(SPEC)
assert SPEC.loader
SPEC.loader.exec_module(tracker)


class ProjectChangeTrackerTests(unittest.TestCase):
    def test_merge_only_tracks_changes_new_to_every_parent(self):
        def fake_git(_root, *args):
            if args[:2] == ("rev-list", "--parents"):
                return "merge first-parent second-parent\n"
            self.assertEqual(args, (
                "diff-tree", "--no-commit-id", "--name-only", "-r", "-c", "merge"
            ))
            return "index.html\n"

        with patch.object(tracker, "git", side_effect=fake_git):
            self.assertEqual(tracker.changed_files_for_commit(ROOT, "merge"), {"index.html"})

        self.assertEqual(tracker.changed_files_for_commit(ROOT, "a41a31f2"), set())

    def test_regular_commit_still_tracks_site_change(self):
        def fake_git(_root, *args):
            if args[:2] == ("rev-list", "--parents"):
                return "regular parent\n"
            self.assertEqual(args, (
                "show", "--first-parent", "--pretty=format:", "--name-only", "regular"
            ))
            return "public.html\n"

        with patch.object(tracker, "git", side_effect=fake_git):
            self.assertEqual(tracker.changed_files_for_commit(ROOT, "regular"), {"public.html"})

    def test_unlinked_site_changes_still_require_cr(self):
        for sha in ("merge", "regular"):
            with self.subTest(sha=sha), patch.object(tracker, "git", return_value=f"{sha}\n"), \
                    patch.object(tracker, "commit_request_map", return_value={}), \
                    patch.object(tracker, "changed_files_for_commit", return_value={"index.html"}), \
                    patch.object(tracker, "commit_metadata", return_value=("2026-10-25", sha)), \
                    patch.object(tracker, "impact_for_commit", return_value=([], [])):
                changes = tracker.history_changes(ROOT, "base..HEAD")
                self.assertEqual(len(changes), 1)
                self.assertEqual(changes[0]["coverage"], "缺少管理連結")

    def test_dashboard_outputs_are_tracked(self):
        self.assertTrue(tracker.is_site_path("dashboard/index.html"))
        self.assertTrue(tracker.is_site_path("dashboard/status.json"))
        self.assertNotIn("dashboard/custom.html", tracker.GENERATED_ONLY_FILES)

    def test_normalize_windows_path(self):
        self.assertEqual(tracker.normalize(r"cards\example.html"), "cards/example.html")

    def test_normalize_preserves_dot_directories(self):
        for path in (".github/workflows/example.yml", "./.github/workflows/example.yml",
                     "././.github/workflows/example.yml", r".\.github\workflows\example.yml"):
            with self.subTest(path=path):
                self.assertEqual(tracker.normalize(path), ".github/workflows/example.yml")
                self.assertTrue(tracker.is_site_path(path))
        self.assertEqual(tracker.normalize("./cards/example.html"), "cards/example.html")
        self.assertEqual(tracker.normalize("../example.html"), "../example.html")

    def test_dot_directory_exclusions_remain_in_effect(self):
        path = ".github/workflows/project-management-check.yml"
        self.assertTrue(tracker.is_management_path(path))
        self.assertFalse(tracker.is_site_path(path))
        for path in (".codex/example.html", ".agents/example.html"):
            self.assertFalse(tracker.is_site_path(path))

    def test_workflow_changes_require_cr_in_worktree(self):
        workflow = ".github/workflows/dashboard-publish.yml"
        def fake_git(_root, *args, **kwargs):
            if args in (("diff", "--name-only"), ("ls-files",)):
                return workflow + "\n"
            return ""
        with patch.object(tracker, "git", side_effect=fake_git), \
                patch.object(tracker, "json_worktree", return_value=None), \
                patch.object(tracker, "requests_worktree", return_value={}):
            working = tracker.current_worktree(ROOT)
        self.assertEqual(working["files"], [workflow])
        self.assertEqual(working["coverage"], "缺少管理連結")

    def test_management_paths_are_not_site_changes(self):
        self.assertTrue(tracker.is_management_path("docs/project-management/project-dashboard.md"))
        self.assertFalse(tracker.is_site_path("docs/project-management/project-dashboard.md"))

    def test_site_paths_cover_pages_assets_and_generators(self):
        for path in ["index.html", "cards/example.html", "img/example.webp", "css/base.css", "build.py"]:
            with self.subTest(path=path):
                self.assertTrue(tracker.is_site_path(path))

    def test_non_card_pages_need_no_cr(self):
        for path in ["topics/acne.html", "web/example.html", "calc/example.html",
                     "growth-calculator.html", "about.html", "tool.html"]:
            with self.subTest(path=path):
                self.assertFalse(tracker.is_site_path(path))
        for path in ["index.html", "public.html", "404.html", "all-cards.html",
                     "retired-cards.html", "cards/example.html"]:
            with self.subTest(path=path):
                self.assertTrue(tracker.is_site_path(path))

    def test_tool_only_assets_need_no_cr(self):
        for path in ["css/growth-calculator.css", "css/medicine-explorer-theme.css", "css/trust-pages.css",
                     "js/medicine-explorer-shell.js", "js/tcm-formula-explorer.js", "css/new-tool.css"]:
            with self.subTest(path=path):
                self.assertFalse(tracker.is_site_path(path))
        for path in sorted(tracker.CARD_SHARED_ASSETS):
            with self.subTest(path=path):
                self.assertTrue((ROOT / path).is_file(), f"listed shared asset is missing: {path}")
                self.assertTrue(tracker.is_site_path(path))

    def test_shared_scripts_and_site_programs_require_cr(self):
        for path in ["js/search.js", "js/favorites-core.js", "qrious.min.js",
                     "scripts/incremental_build.py", "scripts/package_pages.py"]:
            with self.subTest(path=path):
                self.assertTrue((ROOT / path).is_file())
                self.assertTrue(tracker.is_site_path(path))
        for path in ["js/favorite-button.js", "js/favorites-transfer.js", "css/favorites.css", "favorites.html",
                     "taiwan_child_growth_data.js", "config/pages-allowlist.json", ".gitignore",
                     "scripts/check_site.py", "scripts/check_pages_artifact.py", "tests/test_build_dates.py"]:
            with self.subTest(path=path):
                self.assertFalse(tracker.is_site_path(path))

    def test_shared_script_change_without_cr_is_reported(self):
        for path, coverage in (("js/search.js", "缺少管理連結"), ("js/favorite-button.js", "沒有未提交網站變更")):
            def fake_git(_root, *args, **kwargs):
                return path + "\n" if args in (("diff", "--name-only"), ("ls-files",)) else ""
            with self.subTest(path=path), patch.object(tracker, "git", side_effect=fake_git), \
                    patch.object(tracker, "json_worktree", return_value=None), \
                    patch.object(tracker, "requests_worktree", return_value={}):
                self.assertEqual(tracker.current_worktree(ROOT)["coverage"], coverage)

    def test_card_side_pages_only_use_listed_shared_assets(self):
        import re
        pages = [ROOT / name for name in sorted(tracker.SITE_FILES) if name.endswith(".html")]
        pages += sorted((ROOT / "cards").glob("*.html")) + sorted((ROOT / "templates").rglob("*.html"))
        pages += [ROOT / "scripts/site_footer.py", ROOT / "scripts/site_header.py",
                  ROOT / "scripts/card_archive.py"]
        # Any local css/js file, including the repository root; "//host/..." is external.
        pattern = re.compile(r"(?:href|src)=[\"'](?!//)(?:\.{1,2}/|/)*(\w[\w./-]*?\.(?:css|js))(?=[?#\"'])")
        self.assertEqual(pattern.findall('src="../root.min.js" href="./css/a.css?v=2" src="//x.tw/b.js" src="https://x.tw/c.js"'),
                         ["root.min.js", "css/a.css"])
        unlisted = {}
        for page in pages:
            if not page.is_file():
                continue
            for asset in pattern.findall(page.read_text(encoding="utf-8", errors="ignore")):
                if asset not in tracker.CARD_SHARED_ASSETS:
                    unlisted.setdefault(asset, page.relative_to(ROOT).as_posix())
        self.assertEqual(unlisted, {}, "card-side pages use css/js files missing from CARD_SHARED_ASSETS")

    def test_ai_entry_files_are_management_paths(self):
        for path in ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".github/copilot-instructions.md"]:
            with self.subTest(path=path):
                self.assertTrue(tracker.is_management_path(path))
                self.assertFalse(tracker.is_site_path(path))

    def test_outputs_and_research_docs_are_not_site_changes(self):
        self.assertFalse(tracker.is_site_path("output/preview/index.html"))
        self.assertFalse(tracker.is_site_path("docs/research.html"))
        self.assertFalse(tracker.is_site_path("data/untracked-research.json", tracked=False))

    def test_classification_can_return_multiple_areas(self):
        areas = tracker.classify_areas({"manifest.json", "index.html", "sw.js"})
        self.assertIn("外觀與品牌", areas)
        self.assertIn("入口與導覽", areas)
        self.assertIn("PWA／快取", areas)

    def test_new_series_derives_series_and_pages(self):
        before = {}
        after = {"demo": {"steps": ["img/demo_1.webp", "img/demo_2.webp"]}}
        series, pages = tracker.changed_series_and_pages(before, after)
        self.assertEqual(series, {"demo"})
        self.assertEqual(pages, {"demo_1", "demo_2"})

    def test_content_change_derives_page(self):
        old = [{"image": "img/demo.webp", "summary": "old"}]
        new = [{"image": "img/demo.webp", "summary": "new"}]
        _, pages = tracker.changed_series_and_pages({}, {}, old, new)
        self.assertEqual(pages, {"demo"})

    def test_page_filter_is_exact(self):
        changes = [
            {"page_ids": ["a"], "series_ids": ["s"], "request_ids": ["CR-1"]},
            {"page_ids": ["ab"], "series_ids": ["s2"], "request_ids": ["CR-2"]},
        ]
        self.assertEqual(tracker.filter_changes(changes, "a", None, None), [changes[0]])

    def test_head_to_head_skips_history_and_catches_uncommitted_site_change(self):
        def fake_git(_root, *args, **kwargs):
            if args[:2] == ("rev-list", "--reverse"):
                self.assertEqual(args[2], "HEAD..HEAD")
                return ""
            if args == ("rev-parse", "HEAD"):
                return "deadbeef" * 5 + "\n"
            if args in (("diff", "--name-only"), ("ls-files",)):
                return "index.html\n"
            return ""

        with patch.object(tracker, "git", side_effect=fake_git), \
                patch.object(tracker, "commit_request_map", side_effect=AssertionError("history map should be skipped")), \
                patch.object(tracker, "requests_worktree", return_value={}):
            report = tracker.build_report(ROOT, "HEAD..HEAD", True, None, None, None)

        self.assertEqual(report["changes"], [])
        self.assertEqual(report["working_tree"]["files"], ["index.html"])
        self.assertEqual(report["working_tree"]["coverage"], "缺少管理連結")
        self.assertIn("目前未提交網站變更：缺少管理連結", report["problems"])

    def test_current_worktree_skips_untouched_json_and_still_maps_card_series(self):
        def fake_git(_root, *args, **kwargs):
            if args in (("diff", "--name-only"), ("ls-files",)):
                return "cards/demo_1.html\n"
            return ""

        worktree_calls = []

        def fake_json_worktree(_root, path):
            worktree_calls.append(path)
            if path == "cards.json":
                return {"demo_series": {"steps": ["img/demo_1.webp"]}}
            raise AssertionError(f"Unexpected json_worktree read: {path}")

        with patch.object(tracker, "git", side_effect=fake_git), \
                patch.object(tracker, "json_at", side_effect=AssertionError("untouched HEAD json should not be read")), \
                patch.object(tracker, "json_worktree", side_effect=fake_json_worktree), \
                patch.object(tracker, "requests_worktree", return_value={}):
            working = tracker.current_worktree(ROOT)

        self.assertEqual(worktree_calls, ["cards.json"])
        self.assertEqual(working["page_ids"], ["demo_1"])
        self.assertEqual(working["series_ids"], ["demo_series"])
        self.assertEqual(working["coverage"], "缺少管理連結")

    def test_impact_for_commit_skips_untouched_json(self):
        with patch.object(tracker, "json_at", side_effect=AssertionError("no git show expected for dashboard-only")):
            self.assertEqual(tracker.impact_for_commit(ROOT, "abc1234", {"dashboard/status.json"}), ([], []))

        seen = []

        def fake_json_at(_root, ref, path):
            seen.append((ref, path))
            if path == "cards.json":
                return {"demo_series": {"steps": ["img/demo_1.webp"]}}
            raise AssertionError(f"Unexpected json_at: {ref}:{path}")

        with patch.object(tracker, "json_at", side_effect=fake_json_at):
            pages, series = tracker.impact_for_commit(ROOT, "abc1234", {"cards/demo_1.html"})
        self.assertEqual(pages, ["demo_1"])
        self.assertEqual(series, ["demo_series"])
        self.assertEqual(seen, [("abc1234", "cards.json")])

    def test_live_history_report_has_stable_shape(self):
        report = tracker.build_report(
            ROOT, f"{tracker.TRACKING_START}..HEAD", False, None, None, None
        )
        self.assertEqual(report["schema_version"], 1)
        self.assertEqual(report["head"], tracker.git(ROOT, "rev-parse", "HEAD").strip())
        self.assertIn("history_changes", report["summary"])
        self.assertIsInstance(report["changes"], list)
        self.assertEqual(report["summary"]["missing_history"], len(report["problems"]))


if __name__ == "__main__":
    unittest.main(verbosity=2)
