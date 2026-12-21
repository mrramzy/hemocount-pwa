"""Stage a public HemoCount build and serve it locally; no external dependencies."""
import argparse
import hashlib
import http.server
import json
import re
import shutil
import threading
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PUBLIC = ("index.html", "mobile-shell.js", "count-voice.js", "app.js", "cloud.js", "auth-config.js", "auth.css",
          "updates.js", "manifest.json", "sw.js", "calculators.js", "manual-count.js",
          "counter-core.js", "counter-workspace.css", "atlas-reference.js",
          "field-counter.js", "visual-report.js", "sre-patterns.js", "sre-engine.js", "sre-ui.js", "sre.css")
ASSETS = ("logo.png", "icon-192.png", "icon-512.png", "maskable-512.png",
          "apple-touch-icon.png", "favicon.png", "oligosoft-icon-dark.svg",
          "oligosoft-icon-light.svg", "oligosoft-stacked-dark.svg",
          "oligosoft-stacked-light.svg", "oligosoft-wordmark-dark.svg",
          "oligosoft-wordmark-light.svg")

def stage(destination, url="", key=""):
    dest = Path(destination).resolve()
    if dest.exists() and (not dest.is_dir() or any(dest.iterdir())):
        raise ValueError("Destination must be a new or empty directory.")
    if url or key:
        if not re.fullmatch(r"https://[a-z0-9-]+\.supabase\.co", url) or not re.fullmatch(r"sb_publishable_[A-Za-z0-9_-]+", key):
            raise ValueError("Use only HTTPS Supabase URL and sb_publishable_ key.")
    paths = [Path(p) for p in PUBLIC] + [Path("assets") / p for p in ASSETS]
    for p in paths:
        if not (ROOT / p).is_file():
            raise FileNotFoundError(p)
    dest.mkdir(parents=True, exist_ok=True)
    for p in paths:
        (dest / p).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / p, dest / p)
    if url:
        (dest / "auth-config.js").write_text("window.HEMO_AUTH_CONFIG = "+json.dumps({"url": url, "publishableKey": key})+";\n",encoding="utf-8")
    digest = hashlib.sha256()
    for p in sorted(paths):
        digest.update(str(p.as_posix()).encode())
        digest.update((dest/p).read_bytes())
    sw = dest / "sw.js"
    sw.write_text(sw.read_text(encoding="utf-8").replace("HEMO_BUILD_ID", digest.hexdigest()[:16]),encoding="utf-8")
    return dest

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

def main():
    import os
    p = argparse.ArgumentParser()
    p.add_argument("--destination", default=str(ROOT / "dist" / "local-test"))
    p.add_argument("--port", type=int, default=8902)
    p.add_argument("--stage-only", action="store_true")
    p.add_argument("--serve-existing", action="store_true")
    p.add_argument("--open", action="store_true")
    args = p.parse_args()
    if args.serve_existing:
        dest = Path(args.destination).resolve()
        if not (dest / "index.html").is_file() or not (dest / "sw.js").is_file():
            p.error("Missing staged application.")
    else:
        dest = stage(args.destination, os.environ.get("HEMO_SUPABASE_URL", ""), os.environ.get("HEMO_SUPABASE_PUBLISHABLE_KEY", ""))
    print(f"Staged public files: {dest}", flush=True)
    if args.stage_only:
        return
    addr = ("127.0.0.1", args.port)
    httpd = http.server.ThreadingHTTPServer(addr, lambda *a, **kw: Handler(*a, directory=str(dest), **kw))
    url = f"http://127.0.0.1:{args.port}/"
    print(f"HemoCount test: {url} (synthetic data only). Ctrl+C stops server.", flush=True)
    if args.open:
        threading.Timer(0.5, lambda: webbrowser.open(url)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()

if __name__ == "__main__":
    main()
