"""Turn source WebP into files the WeChat client will actually pack.

Alpha images become PNG. Opaque images become JPEG. WebP is left out of the
installed package, so the phone reports those files as missing.
"""

import json
import sys
from pathlib import Path

from PIL import Image


def chunks(data: bytes):
    if data[:4] != b"RIFF" or data[8:12] != b"WEBP":
        raise ValueError("not a webp")
    pos = 12
    parsed = []
    while pos + 8 <= len(data):
        tag = data[pos : pos + 4]
        size = int.from_bytes(data[pos + 4 : pos + 8], "little")
        body = data[pos + 8 : pos + 8 + size]
        parsed.append((tag, body))
        pos += 8 + size + (size & 1)
    return parsed


def main() -> None:
    source = Path(sys.argv[1])
    destination = Path(sys.argv[2])
    destination.mkdir(parents=True, exist_ok=True)
    for stale in destination.rglob("*.webp"):
        stale.unlink()
    mapping = {}
    for file in sorted(source.rglob("*.webp")):
        rel = file.relative_to(source).as_posix()
        data = file.read_bytes()
        alpha = any(tag == b"ALPH" for tag, _body in chunks(data))
        if alpha:
            out_rel = str(Path(rel).with_suffix(".png")).replace("\\", "/")
            target = destination / out_rel
            target.parent.mkdir(parents=True, exist_ok=True)
            Image.open(file).convert("RGBA").save(target, "PNG", optimize=True)
        else:
            out_rel = str(Path(rel).with_suffix(".jpg")).replace("\\", "/")
            target = destination / out_rel
            target.parent.mkdir(parents=True, exist_ok=True)
            Image.open(file).convert("RGB").save(target, "JPEG", quality=82, optimize=True)
        mapping[rel] = out_rel
    json.dump(mapping, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()
