# Competency Framework Version Management

This document describes how versions of **The SDE RTP Competency Framework** are pinned, incremented, and released for citation in publications, grant reports, and documentation.

---

## 1. How the Version Is Pinned

The Competency Framework uses semantic versioning (`MAJOR.MINOR.PATCH`) with a dedicated `cf-v` Git tag prefix (for example, `cf-v1.0.0`) to keep framework releases distinct from general repository or tooling tags.

The current version is pinned in two synchronized files plus an annotated Git tag:

1. **`CITATION.cff`** (repository root)
   - Stores `version`, `date-released`, `url`, `authors`, and an optional Zenodo `doi` under `identifiers`.
   - Powers GitHub's **Cite this repository** widget and is bundled into every release archive.
2. **`astro-app/src/data/frameworkVersion.json`**
   - Stores `version`, `tag`, `releaseDate`, and `doi` for the Astro website (`sdertp.org`).
   - Imported at build time by:
     - `astro-app/src/components/Sidebar.jsx` (sidebar footer link)
     - `astro-app/src/components/CFOverview.jsx` (**Version & How to Cite** section and copyable citations)
     - `astro-app/src/components/CFVersionBadge.jsx` & `astro-app/src/components/CFVersionBadge.astro` (header version badge on all Competency Framework pages)
3. **Annotated Git tag (`cf-vX.Y.Z`)**
   - Pins the exact repository commit corresponding to that framework release.

---

## 2. How the Version Is Incremented

Use `scripts/tag_framework_version.py` to update both `CITATION.cff` and `astro-app/src/data/frameworkVersion.json` together:

```bash
python scripts/tag_framework_version.py 1.1.0
```

You can pass either a bare semantic version (`1.1.0`) or a prefixed tag (`cf-v1.1.0`).

### Optional Flags

- `--date YYYY-MM-DD`: Set a specific release date (defaults to today's date).
- `--doi 10.5281/zenodo.XXXXXXX`: Record a Zenodo DOI in both `CITATION.cff` and `astro-app/src/data/frameworkVersion.json`.

The script validates the semantic version and date format, updates both files, and prints the exact `git` commands to commit, tag, and push.

---

## 3. How a Release Is Made

1. **Bump the version** locally:
   ```bash
   python scripts/tag_framework_version.py 1.1.0
   ```
2. **Review `CITATION.cff`** (authors, release date, keywords) if anything has changed.
3. **Commit, create an annotated tag, and push**:
   ```bash
   git add CITATION.cff astro-app/src/data/frameworkVersion.json
   git commit -m "chore: release competency framework cf-v1.1.0"
   git tag -a cf-v1.1.0 -m "SDE RTP Competency Framework cf-v1.1.0"
   git push origin main cf-v1.1.0
   ```

### Automated Workflows on Push

- **Website deployment (`.github/workflows/deploy-astro.yml`)**:
  Pushing to `main` rebuilds and deploys `sdertp.org` with the updated version badges and **How to Cite** block.
- **Framework release packaging (`.github/workflows/release-framework.yml`)**:
  Pushing any tag matching `cf-v*`:
  1. Validates all YAML files and runs unit tests (`scripts/validate_yml.py` and `scripts/test_validate_yml.py`).
  2. Builds the merged framework data (`scripts/build_data.py`), producing `safe_*.yaml`, `skills_index.yaml`, and `satre_mapping.yaml`.
  3. Packages the built data files alongside `CITATION.cff`, `LICENSE`, and `README.md` into `sde-rtp-competency-framework-<tag>.tar.gz` and `.zip`.
  4. Creates a GitHub Release (`SDE RTP Competency Framework <tag>`) with auto-generated release notes and attaches both snapshot archives.

---

## 4. Optional Zenodo DOI Integration

If [Zenodo](https://zenodo.org) GitHub integration is enabled for `UoM-Data-Science-Platforms/sde-skills`, creating a GitHub Release automatically archives the snapshot on Zenodo and mints a permanent DOI.

Once the DOI is minted, you can record it in the repository metadata for future site builds:

```bash
python scripts/tag_framework_version.py 1.1.0 --doi 10.5281/zenodo.XXXXXXX
```
