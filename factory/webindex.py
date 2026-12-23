"""The dashboard build (web/dist) as the control plane serves it, from either of two places.

The build is relative (web/vite.config.ts `base: './'`): index.html names its scripts, styles and icon as ./<file>. A
single-page app's index.html answers every path, /r/<id>/overview included, so those have to become absolute before
it goes out: / on the app's own origin, the API proxy's prefix when Kiro Crew is reached through a remote front door
(factory/kirocrew/routes.py). The second also gets the two prefixes the dashboard puts in front of its routes and its
API calls (web/src/lib/mount.ts).
"""
from __future__ import annotations

import json
from pathlib import Path

from fastapi import HTTPException
from fastapi.responses import FileResponse, HTMLResponse, Response


def _script_json(value: object) -> str:
    """JSON that cannot close the <script> element it is written into."""
    return json.dumps(value).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")


def index_html(dist: Path, base: str = "", api: str = "") -> HTMLResponse:
    index = dist / "index.html"
    if not index.is_file():
        raise HTTPException(503, "dashboard is not built (cd web && npm run build)")
    page = index.read_text(encoding="utf-8")
    page = page.replace('="./', f'="{base}/')
    if base or api:
        mount = f"<script>window.__AF_MOUNT__ = {_script_json({'base': base, 'api': api})};</script>"
        page = page.replace("<head>", "<head>" + mount, 1)
    return HTMLResponse(page, headers={"Cache-Control": "no-cache"})


def serve(dist: Path, path: str, base: str = "", api: str = "") -> Response:
    """A real file of the build, or index.html for any other path."""
    target = (dist / path).resolve()
    if path and target.is_file() and dist.resolve() in target.parents:
        return FileResponse(target)
    return index_html(dist, base, api)
