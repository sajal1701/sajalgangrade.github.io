#!/usr/bin/env python3
"""Create the static preview directory from the editable Pages source."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist"

def main():
    OUTPUT.mkdir(exist_ok=True)
    for name in ("index.html", "resume.html"):
        shutil.copy2(ROOT / name, OUTPUT / name)
    shutil.copytree(ROOT / "assets", OUTPUT / "assets", dirs_exist_ok=True)
    print(f"Static site prepared in {OUTPUT}")

if __name__ == "__main__":
    main()
