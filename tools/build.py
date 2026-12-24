"""Build the offline Umbra reader. Only the Python 3.10+ standard library is used.

The entry template controls ordering. Each insertion is either literal UTF-8,
a base64 asset or escaped license text. No shell commands or network access.
"""
# SPDX-License-Identifier: MIT
from __future__ import annotations

import argparse
import base64
import hashlib
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENTRY = "content/reader.in"
DEST = ROOT / "docs" / "index.html"
TOKEN = re.compile(rb"\[\[umbra:(text|base64|escape):([A-Za-z0-9_./-]+)\]\]")


def assemble() -> tuple[bytes, dict[str, str]]:
    """Return both the assembled site and digests of every consumed input."""
    digests: dict[str, str] = {}

    def insert(name: str, mode: str, parents: tuple[str, ...]) -> bytes:
        if name in parents:
            raise ValueError(f"Include loop at {name}")
        path = (ROOT / name).resolve(strict=True)
        if path.relative_to(ROOT).as_posix() != name:
            raise ValueError(f"Not a canonical project path: {name}")
        if name != "LICENSE" and not name.startswith(("content/", "viewer/", "materials/")):
            raise ValueError(f"Unexpected input: {name}")
        data = path.read_bytes()
        digests[name] = hashlib.sha256(data).hexdigest()
        if mode == "base64":
            return base64.b64encode(data)
        if mode == "escape":
            return html.escape(data.decode("utf-8")).encode("utf-8")

        def include(match: re.Match[bytes]) -> bytes:
            op, child = (x.decode("ascii") for x in match.groups())
            return insert(child, op, parents + (name,))

        return TOKEN.sub(include, data)

    result = insert(ENTRY, "text", ())
    if b"[[umbra:" in result:
        raise ValueError("Unresolved template directive")
    return result, digests


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="compare with the committed reader without writing")
    args = parser.parse_args()
    data, digests = assemble()
    if args.check:
        if not DEST.is_file() or DEST.read_bytes() != data:
            raise SystemExit("docs/index.html differs from its inputs")
    else:
        DEST.parent.mkdir(exist_ok=True)
        DEST.write_bytes(data)
    print(f"{len(digests)} inputs, {len(data):,} bytes")
    print(f"{hashlib.sha256(data).hexdigest()}  docs/index.html")


if __name__ == "__main__":
    main()
