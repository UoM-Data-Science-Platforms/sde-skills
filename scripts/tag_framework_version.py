#!/usr/bin/env python3
"""
Update the Competency Framework version across CITATION.cff and Astro metadata.

Usage:
    python scripts/tag_framework_version.py 1.0.0
    python scripts/tag_framework_version.py cf-v1.0.0 --date 2026-12-07
    python scripts/tag_framework_version.py 1.0.0 --doi 10.5281/zenodo.1234567
"""

import argparse
import datetime as dt
import json
import re
from pathlib import Path

SEMVER_RE = re.compile(r"^(?:cf-v|v)?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$")


def normalize_version(raw: str) -> tuple[str, str]:
    """Return (semver, tag) from a raw version or tag string."""
    match = SEMVER_RE.match(raw.strip())
    if not match:
        raise ValueError(
            f"Invalid version '{raw}'. Expected semantic version like '1.0.0' or 'cf-v1.0.0'."
        )
    semver = match.group(1)
    return semver, f"cf-v{semver}"


def update_citation_cff(path: Path, semver: str, release_date: str, doi: str | None) -> None:
    """Update version, date-released, and optional DOI in CITATION.cff while preserving comments."""
    text = path.read_text(encoding="utf-8")
    text = re.sub(r'^version:\s*".*?"', f'version: "{semver}"', text, count=1, flags=re.MULTILINE)
    text = re.sub(
        r'^date-released:\s*".*?"',
        f'date-released: "{release_date}"',
        text,
        count=1,
        flags=re.MULTILINE,
    )

    if doi:
        doi_block = (
            "identifiers:\n"
            "  - type: doi\n"
            f'    value: "{doi}"\n'
        )
        if re.search(r"^identifiers:", text, flags=re.MULTILINE):
            text = re.sub(
                r"^identifiers:\n(?:\s+-.*\n(?:\s+.*\n)*)?",
                doi_block,
                text,
                count=1,
                flags=re.MULTILINE,
            )
        else:
            text = text.rstrip() + "\n" + doi_block

    path.write_text(text, encoding="utf-8")


def update_framework_json(
    path: Path, semver: str, tag: str, release_date: str, doi: str | None
) -> None:
    """Update astro-app/src/data/frameworkVersion.json."""
    data = json.loads(path.read_text(encoding="utf-8"))
    data["version"] = semver
    data["tag"] = tag
    data["releaseDate"] = release_date
    if doi is not None:
        data["doi"] = doi
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Update Competency Framework version metadata for a release."
    )
    parser.add_argument("version", help="Semantic version (e.g. 1.0.0 or cf-v1.0.0)")
    parser.add_argument(
        "--date",
        default=dt.date.today().isoformat(),
        help="Release date in YYYY-MM-DD format (default: today)",
    )
    parser.add_argument(
        "--doi",
        default=None,
        help="Optional Zenodo/publication DOI (e.g. 10.5281/zenodo.1234567)",
    )
    args = parser.parse_args()

    semver, tag = normalize_version(args.version)
    dt.date.fromisoformat(args.date)  # Validate date format

    root = Path(__file__).resolve().parent.parent
    citation_path = root / "CITATION.cff"
    json_path = root / "astro-app" / "src" / "data" / "frameworkVersion.json"

    update_citation_cff(citation_path, semver, args.date, args.doi)
    update_framework_json(json_path, semver, tag, args.date, args.doi)

    print(f"Updated {citation_path.relative_to(root)} and {json_path.relative_to(root)} to {tag} ({args.date}).")
    print("\nNext steps to tag and publish:")
    print(f"  git add CITATION.cff astro-app/src/data/frameworkVersion.json")
    print(f'  git commit -m "chore: release competency framework {tag}"')
    print(f'  git tag -a {tag} -m "SDE RTP Competency Framework {tag}"')
    print(f"  git push origin main {tag}")


if __name__ == "__main__":
    main()
