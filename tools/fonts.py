"""Make the three Devanagari fonts smaller: the same glyphs and shaping rules, without hinting.

    pip install fonttools brotli && npm install && python3 tools/fonts.py

The results are committed in src/fonts/, so nobody needs this to build or run the app.
"""

import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACKAGES = ROOT / "node_modules" / "@fontsource"
OUT = ROOT / "src" / "fonts"

for family, name in [("mukta", "mukta-devanagari-400"), ("mukta", "mukta-devanagari-700"), ("yatra-one", "yatra-one-devanagari-400")]:
    subprocess.run(
        ["pyftsubset", PACKAGES / family / "files" / f"{name}-normal.woff2", "--unicodes=*", "--layout-features=*",
         "--no-hinting", "--desubroutinize", "--flavor=woff2", f"--output-file={OUT / name}.woff2"],
        check=True,
    )
    shutil.copy(PACKAGES / family / "LICENSE", OUT / f"OFL-{family}.txt")
