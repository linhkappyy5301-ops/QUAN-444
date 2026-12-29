"""Mở trang game cục bộ qua Playwright MCP với phiên trình duyệt riêng."""
import asyncio
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
import sys
from threading import Thread
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client


class Game(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


async def smoke(origin, version, folder):
    modules = Path(os.environ["NODE_PATH"])
    exe = os.environ.get("CHROMIUM_PATH")
    args = [str(modules / "@playwright/mcp/cli.js"), "--headless", "--isolated",
            "--block-service-workers", "--allowed-origins", origin,
            "--output-dir", folder, "--browser", "chromium"]
    if exe:
        args.extend(["--executable-path", exe])
    env = {"PLAYWRIGHT_BROWSERS_PATH": os.environ["PLAYWRIGHT_BROWSERS_PATH"],
           "HOME": folder, "PATH": os.environ["PATH"], "DO_NOT_TRACK": "1"}
    server = StdioServerParameters(command=shutil.which("node"), args=args, env=env, cwd=folder)
    async with stdio_client(server) as (reader, writer):
        async with ClientSession(reader, writer) as session:
            await session.initialize()
            tools = {t.name for t in (await session.list_tools()).tools}
            if not {"browser_navigate", "browser_close"} <= tools:
                raise RuntimeError("Thiếu công cụ điều hướng MCP")
            res = await session.call_tool("browser_navigate", {"url": origin + "/index.html?khach=1"})
            msg = "\n".join(getattr(part, "text", "") for part in res.content)
            if getattr(res, "isError", False) or f"QUẬN 444 {version} " not in msg:
                raise RuntimeError(f"MCP không mở đúng tiêu đề {version}. {msg[:300]}")
            await session.call_tool("browser_close", {})
            print(f"Playwright MCP · mở đúng trang QUẬN 444 {version} trên 127.0.0.1")


if __name__ == "__main__":
    game = Path(__file__).resolve().parents[3] / "11"
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Game, directory=str(game))) as http:
        Thread(target=http.serve_forever, daemon=True).start()
        try:
            asyncio.run(smoke(f"http://127.0.0.1:{http.server_port}", sys.argv[1], sys.argv[2]))
        finally:
            http.shutdown()
