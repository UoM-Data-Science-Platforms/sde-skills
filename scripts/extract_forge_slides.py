"""Extract speaker notes and slide titles from the SDE Forge PowerPoint deck
and match them 1:1 with the exported PNG slides into a JSON file.

Uses only Python's standard library (zipfile + xml.etree.ElementTree),
so no external dependencies such as python-pptx are required.

Usage:
    python scripts/extract_forge_slides.py
"""

from __future__ import annotations

import json
import posixpath
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "rel": "http://schemas.openxmlformats.org/package/2006/relationships",
}

NOTES_REL_TYPE = (
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide"
)

REPO_ROOT = Path(__file__).resolve().parent.parent
FORGE_DIR = REPO_ROOT / "astro-app" / "public" / "assets" / "forge-slides"
PPTX_PATH = FORGE_DIR / "TO SHARE Combined SDE Forge Sessions 1-9.pptx"
IMG_DIR = FORGE_DIR / "img"
OUTPUT_JSON = REPO_ROOT / "astro-app" / "src" / "data" / "forge_slides.json"


def _resolve_rel_target(base_dir: str, target: str) -> str:
    """Resolve an OOXML relationship Target relative to base_dir inside the zip."""
    if target.startswith("/"):
        return target.lstrip("/")
    return posixpath.normpath(posixpath.join(base_dir, target))


def _extract_txbody_lines(tx_body: ET.Element) -> list[str]:
    """Extract paragraph strings from a <p:txBody> element."""
    lines: list[str] = []
    for para in tx_body.findall("a:p", NS):
        parts: list[str] = []
        for child in para:
            tag = child.tag.rsplit("}", 1)[-1]
            if tag == "r":
                t_el = child.find("a:t", NS)
                if t_el is not None and t_el.text:
                    parts.append(t_el.text)
            elif tag == "fld":
                t_el = child.find("a:t", NS)
                if t_el is not None and t_el.text:
                    parts.append(t_el.text)
            elif tag == "br":
                parts.append("\n")
        lines.append("".join(parts).strip())
    return lines


def _extract_slide_title(slide_xml: bytes) -> str:
    """Return the text of the title / centered-title placeholder on a slide."""
    root = ET.fromstring(slide_xml)
    for sp in root.findall(".//p:spTree/p:sp", NS):
        ph = sp.find("p:nvSpPr/p:nvPr/p:ph", NS)
        if ph is None:
            continue
        ph_type = ph.attrib.get("type", "")
        if ph_type in ("title", "ctrTitle"):
            tx_body = sp.find("p:txBody", NS)
            if tx_body is not None:
                lines = [ln for ln in _extract_txbody_lines(tx_body) if ln]
                if lines:
                    return " ".join(lines)
    return ""


def _extract_notes_text(notes_xml: bytes) -> str:
    """Return speaker notes text from the body placeholder of a notesSlide XML."""
    root = ET.fromstring(notes_xml)
    note_blocks: list[str] = []
    for sp in root.findall(".//p:spTree/p:sp", NS):
        ph = sp.find("p:nvSpPr/p:nvPr/p:ph", NS)
        if ph is None:
            continue
        # Only read the notes body placeholder; ignore sldImg and sldNum.
        if ph.attrib.get("type") == "body":
            tx_body = sp.find("p:txBody", NS)
            if tx_body is not None:
                lines = _extract_txbody_lines(tx_body)
                # Trim leading/trailing empty lines while keeping internal breaks.
                while lines and not lines[0]:
                    lines.pop(0)
                while lines and not lines[-1]:
                    lines.pop()
                if lines:
                    note_blocks.append("\n".join(lines))
    return "\n\n".join(note_blocks).strip()


def extract_slides(pptx_path: Path, img_dir: Path) -> dict:
    """Extract ordered slides + notes from pptx_path and match to Slide{n}.webp."""
    if not pptx_path.exists():
        raise FileNotFoundError(f"PowerPoint file not found: {pptx_path}")

    with zipfile.ZipFile(pptx_path, "r") as zf:
        pres_root = ET.fromstring(zf.read("ppt/presentation.xml"))
        pres_rels_root = ET.fromstring(zf.read("ppt/_rels/presentation.xml.rels"))

        pres_rels = {
            rel.attrib["Id"]: rel.attrib["Target"]
            for rel in pres_rels_root.findall("rel:Relationship", NS)
        }

        sld_ids = pres_root.findall(".//p:sldIdLst/p:sldId", NS)
        slides_data: list[dict] = []
        missing_images: list[str] = []
        notes_count = 0

        for idx, sld_id in enumerate(sld_ids, start=1):
            r_id = sld_id.attrib[f"{{{NS['r']}}}id"]
            slide_target = _resolve_rel_target("ppt", pres_rels[r_id])
            slide_xml = zf.read(slide_target)
            title = _extract_slide_title(slide_xml)

            # Check the slide's .rels file for a linked notesSlide
            slide_dir, slide_filename = posixpath.split(slide_target)
            rels_path = posixpath.join(slide_dir, "_rels", f"{slide_filename}.rels")
            notes = ""
            if rels_path in zf.namelist():
                rels_root = ET.fromstring(zf.read(rels_path))
                for rel in rels_root.findall("rel:Relationship", NS):
                    if rel.attrib.get("Type") == NOTES_REL_TYPE:
                        notes_target = _resolve_rel_target(
                            slide_dir, rel.attrib["Target"]
                        )
                        if notes_target in zf.namelist():
                            notes = _extract_notes_text(zf.read(notes_target))
                        break

            if notes:
                notes_count += 1

            img_filename = f"Slide{idx}.webp"
            if not (img_dir / img_filename).exists():
                missing_images.append(img_filename)

            slides_data.append(
                {
                    "index": idx,
                    "image": f"assets/forge-slides/img/{img_filename}",
                    "title": title,
                    "notes": notes,
                }
            )

    if missing_images:
        print(
            f"Warning: {len(missing_images)} image(s) missing in {img_dir}: "
            f"{missing_images[:5]}",
            file=sys.stderr,
        )

    return {
        "title": "SDE Forge 2026 Slides & Presenter Notes",
        "sourcePptx": pptx_path.name,
        "slidesPdf": "assets/forge-slides/forge_26_slides.pdf",
        "slidesAndNotesPdf": "assets/forge-slides/forge_26_slides_and_notes.pdf",
        "totalSlides": len(slides_data),
        "slidesWithNotes": notes_count,
        "slides": slides_data,
    }


def main() -> None:
    payload = extract_slides(PPTX_PATH, IMG_DIR)
    OUTPUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_JSON.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(
        f"Wrote {OUTPUT_JSON.relative_to(REPO_ROOT)}: "
        f"{payload['totalSlides']} slides ({payload['slidesWithNotes']} with notes)."
    )


if __name__ == "__main__":
    main()
