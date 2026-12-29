"""Copy only the public site from a Git checkout into a fresh Pages directory."""

import argparse
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess


ROOT = Path(__file__).resolve().parents[1]


def _tracked_files() -> set[str]:
    # Use Git's exact case, even on Windows. Reject submodules and symbolic links.
    entries = subprocess.check_output(
        ["git", "ls-files", "--stage", "-z"], cwd=ROOT
    ).decode("utf-8")
    result = set()
    for entry in entries.split("\0"):
        if entry:
            metadata, name = entry.split("\t", 1)
            mode, _, stage = metadata.split()
            if mode in {"100644", "100755"} and stage == "0":
                result.add(name)
    return result


def _card_page(image: str) -> str:
    if not re.fullmatch(r"img/[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(png|jpe?g|webp|gif)", image, re.I):
        raise ValueError(f"Invalid card image path: {image!r}")
    return f"cards/{PurePosixPath(image).stem}.html"


def expected_files() -> set[str]:
    """Return the allowlist for this checkout, using POSIX paths relative to ROOT."""
    tracked = _tracked_files()

    def require_file(name):
        if name not in tracked or "\\" in name:
            raise ValueError(f"Expected a tracked regular file: {name!r}")
        source = ROOT / name
        if not source.is_file() or source.resolve() != source:
            raise ValueError(f"Missing or redirected source: {name!r}")

    for name in ("cards.json", "cards.retired.json"):
        require_file(name)
    config = json.loads((ROOT / "config/pages-allowlist.json").read_text(encoding="utf-8"))
    files = set()
    for group, names in config.items():
        if not isinstance(names, list):
            raise ValueError(f"Expected an explicit list of files for {group}")
        files.update(names)

    # Match the generator's visibility rule. Hidden alone preserves existing URLs.
    series = json.loads((ROOT / "cards.json").read_text(encoding="utf-8"))
    for card in series.values():
        if card.get("hidden") and card.get("publish_at"):
            continue
        for image in card["steps"]:
            files.update((image, _card_page(image)))
    archive = json.loads((ROOT / "cards.retired.json").read_text(encoding="utf-8"))
    for record in archive:
        if record["page"] != _card_page(record["image"]):
            raise ValueError(f"Unexpected retirement page for {record['image']}")
        files.update((record["image"], record["page"]))

    for name in sorted(files):
        require_file(name)
    if len(files) != len({name.casefold() for name in files}):
        raise ValueError("Public paths differ only in case")
    return files


def package(output: Path) -> None:
    files = expected_files()
    output.mkdir(parents=True, exist_ok=True)
    if output.is_symlink() or any(output.iterdir()):
        raise ValueError(f"Expected an empty output directory: {output}")
    for name in sorted(files):
        destination = output / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, destination)
    print(f"Packaged {len(files)} public files in {output}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path)
    try:
        package(parser.parse_args().output)
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError) as exc:
        parser.error(str(exc))
