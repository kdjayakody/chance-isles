"""Build the self-contained game for GitHub Pages using Python 3."""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
DEST = ROOT / "docs"


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


def build():
    css = read("style.css")
    for name, weight in [("lilita", 400), ("medium", 500), ("bold", 700), ("black", 900)]:
        data = base64.b64encode((SRC / (name + ".ttf")).read_bytes()).decode("ascii")
        family = "Lilita" if weight == 400 else "Noto"
        css = (
            f"@font-face{{font-family:{family};font-weight:{weight};"
            f"src:url(data:font/ttf;base64,{data}) format(\"truetype\");font-display:swap}}\n"
            + css
        )
    script = "\n".join(read(file) for file in ("art.js", "levels.js", "game.js"))
    licenses = "\n".join(read(file) for file in ("lilitaone-LICENSE.txt", "notosanssinhala-LICENSE.txt"))
    html = read("index.html").replace("/*STYLE*/", css).replace("/*CODE*/", script)
    html = html.replace("<!--LICENSES-->", "<!--\n" + licenses + "\n-->")
    DEST.mkdir(exist_ok=True)
    (DEST / "index.html").write_bytes(html.encode("utf-8"))


if __name__ == "__main__":
    build()
