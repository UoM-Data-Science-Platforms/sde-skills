# Contributing Guide

Thank you for considering contributing to the SDE Skills project! Here are some guidelines to help you get started:

## Setting Up the Project

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies using `uv`:
   ```bash
   uv install
   ```

3. Set up pre-commit hooks:
   ```bash
   pre-commit install
   ```

## Making Changes

- Lint your code using `ruff`.
- Write clear and concise commit messages.

## Previewing the Site

To preview the Astro app locally:

1. Install Node dependencies:
   ```bash
   cd astro-app
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

The site will be available at `http://localhost:4321/sde-skills`.

Ensure the documentation builds locally before submitting a pull request.

Before previewing competency data changes, validate and regenerate the data from
the repository root:

```bash
python -m pip install -r scripts/requirements-validation.txt
python scripts/validate_yml.py
python -m unittest discover -s scripts -p 'test_validate_yml.py'
python scripts/build_data.py
python scripts/build_skill_references.py
```

The validator checks YAML syntax (including duplicate keys), the current schema,
unique IDs, complete competency levels, supporting references and SATRE reference
integrity. It does not validate SATRE alignment or organisational compliance.
Qualification lists may be empty: no particular certificate is required as a proxy
for competence. New AI entries have all three supporting levels; products and
qualifications are illustrative, with source URLs and review dates in their text.

## Versioning & Citing the Competency Framework

To tag a citable release of the Competency Framework (for publications or grant outputs):

1. Update `CITATION.cff` and `astro-app/src/data/frameworkVersion.json` using the helper script:
   ```bash
   python scripts/tag_framework_version.py 1.0.0
   ```
   (Optionally pass `--date YYYY-MM-DD` or `--doi <zenodo-doi>`.)
2. Commit the updated metadata, create an annotated `cf-v*` tag, and push both to `main`:
   ```bash
   git add CITATION.cff astro-app/src/data/frameworkVersion.json
   git commit -m "chore: release competency framework cf-v1.0.0"
   git tag -a cf-v1.0.0 -m "SDE RTP Competency Framework cf-v1.0.0"
   git push origin main cf-v1.0.0
   ```
3. Pushing a `cf-v*` tag triggers `.github/workflows/release-framework.yml`, which validates the YAML, builds the merged framework data, and creates a GitHub Release with downloadable `.tar.gz` and `.zip` snapshots (and triggers Zenodo DOI minting if Zenodo GitHub integration is enabled).

## Submitting a Pull Request

1. Fork the repository and create a new branch for your changes.
2. Push your changes to your fork.
3. Open a pull request with a clear description of your changes.

Thank you for contributing!
