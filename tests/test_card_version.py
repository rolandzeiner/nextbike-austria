"""Lock the byte-for-byte version sync between manifest, Python, and TS.

With ``CARD_VERSION`` in ``src/const.ts`` behind the manifest, the card's
version banner asks every user to reload and stays after they did, since
the reload serves the same bundle.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

from custom_components.nextbike_austria.const import (
    CARD_VERSION,
    INTEGRATION_VERSION,
)

_MANIFEST = (
    Path(__file__).resolve().parent.parent
    / "custom_components"
    / "nextbike_austria"
    / "manifest.json"
)
_SRC_CONST_TS = Path(__file__).resolve().parent.parent / "src" / "const.ts"
# `\b` on both sides excludes accidental matches inside other identifiers
# (e.g. RETRO_CARD_VERSION) — `_` is a word character so the literal
# CARD_VERSION token stays unambiguous.
_RX = re.compile(r'\bCARD_VERSION\b\s*=\s*"([^"]+)"')


def test_card_version_matches_manifest_and_ts() -> None:
    """manifest.json → INTEGRATION_VERSION → CARD_VERSION → src/const.ts."""
    manifest_version = json.loads(_MANIFEST.read_text(encoding="utf-8"))["version"]
    text = _SRC_CONST_TS.read_text(encoding="utf-8")
    match = _RX.search(text)
    assert match, f"CARD_VERSION literal not found in {_SRC_CONST_TS} — regex stale?"
    assert manifest_version == INTEGRATION_VERSION, (
        "Python INTEGRATION_VERSION drifted from manifest.json; "
        f"got INTEGRATION_VERSION={INTEGRATION_VERSION!r}, "
        f"manifest={manifest_version!r}. Bump both in the same commit."
    )
    assert CARD_VERSION == INTEGRATION_VERSION, (
        "Python CARD_VERSION should be aliased to INTEGRATION_VERSION; "
        f"got CARD_VERSION={CARD_VERSION!r}, "
        f"INTEGRATION_VERSION={INTEGRATION_VERSION!r}."
    )
    assert match.group(1) == INTEGRATION_VERSION, (
        f"Version drift: manifest.json={INTEGRATION_VERSION!r} vs "
        f"src/const.ts={match.group(1)!r} — bump both in the same commit."
    )
