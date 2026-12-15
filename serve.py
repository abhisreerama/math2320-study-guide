#!/usr/bin/env python3
"""Lightweight local HTTP server with HTTP Range support for MATH 2320 Study Guide.

Supports byte-range requests (206 Partial Content) so MP3 audio seeking and
chapter jumping work reliably across Safari, Chrome, Firefox, and mobile browsers.
"""

from __future__ import annotations

import argparse
import mimetypes
import os
import re
import socket
import sys
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote

RANGE_RE = re.compile(r"bytes=(\d*)-(\d*)")


class RangeRequestHandler(SimpleHTTPRequestHandler):
    """Static file handler with single byte-range support and clean caching headers."""

    def __init__(self, *args, directory: str | None = None, **kwargs):
        super().__init__(*args, directory=directory, **kwargs)

    def end_headers(self) -> None:
        self.send_header("Accept-Ranges", "bytes")
        # Keep app code fresh during local use while allowing audio/PDF caching
        path = self.path.split("?", 1)[0]
        if path.endswith((".html", ".js", ".css", ".webmanifest")):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def guess_type(self, path: str) -> str:
        ext = Path(path).suffix.lower()
        overrides = {
            ".webmanifest": "application/manifest+json",
            ".ics": "text/calendar; charset=utf-8",
            ".m3u": "audio/x-mpegurl; charset=utf-8",
            ".md": "text/markdown; charset=utf-8",
            ".svg": "image/svg+xml",
            ".mp3": "audio/mpeg",
        }
        if ext in overrides:
            return overrides[ext]
        return super().guess_type(path)

    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()

        range_header = self.headers.get("Range")
        if not range_header:
            return super().send_head()

        match = RANGE_RE.match(range_header.strip())
        if not match:
            return super().send_head()

        try:
            f = open(path, "rb")
        except OSError:
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return None

        try:
            fs = os.fstat(f.fileno())
            size = fs.st_size
            start_str, end_str = match.groups()

            if start_str == "" and end_str == "":
                f.close()
                self.send_error(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
                return None

            if start_str == "":
                suffix_len = int(end_str)
                start = max(0, size - suffix_len)
                end = size - 1
            else:
                start = int(start_str)
                end = int(end_str) if end_str else size - 1

            if start >= size or start > end:
                f.close()
                self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
                self.send_header("Content-Range", f"bytes */{size}")
                self.end_headers()
                return None

            end = min(end, size - 1)
            length = end - start + 1
            ctype = self.guess_type(path)

            self.send_response(HTTPStatus.PARTIAL_CONTENT)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.send_header("Content-Length", str(length))
            self.send_header("Last-Modified", self.date_time_string(fs.st_mtime))
            self.end_headers()

            f.seek(start)
            self._range_remaining = length
            return f
        except Exception:
            f.close()
            raise

    def copyfile(self, source, outputfile) -> None:
        remaining = getattr(self, "_range_remaining", None)
        if remaining is None:
            return super().copyfile(source, outputfile)
        self._range_remaining = None
        bufsize = 64 * 1024
        while remaining > 0:
            chunk = source.read(min(bufsize, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


def get_lan_ip() -> str | None:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("192.0.2.1", 80))
            return s.getsockname()[0]
    except OSError:
        return None


def main() -> int:
    parser = argparse.ArgumentParser(description="Serve the MATH 2320 Study Guide app.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address (use 0.0.0.0 for phone on same Wi-Fi)")
    parser.add_argument("--port", type=int, default=8080, help="Port number (default: 8080)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent
    handler = lambda *a, **kw: RangeRequestHandler(*a, directory=str(root), **kw)
    server = ThreadingHTTPServer((args.host, args.port), handler)

    print(f"MATH 2320 Study Guide running at:")
    print(f"  Local:   http://127.0.0.1:{args.port}/")
    if args.host == "0.0.0.0":
        ip = get_lan_ip()
        if ip:
            print(f"  Network: http://{ip}:{args.port}/")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
