import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
const base = "/brovchak-clinic",
  root = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.env.PORT || 4388);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
http
  .createServer(async (req, res) => {
    try {
      const u = new URL(req.url, "http://127.0.0.1");
      if (u.pathname === "/" || u.pathname === base) {
        res.writeHead(302, { Location: `${base}/` }).end();
        return;
      }
      if (!u.pathname.startsWith(`${base}/`)) {
        res.writeHead(404).end();
        return;
      }
      let file = path.resolve(root, `.${decodeURIComponent(u.pathname.slice(base.length))}`);
      if (file !== path.resolve(root) && !file.startsWith(path.resolve(root) + path.sep)) {
        res.writeHead(404).end();
        return;
      }
      if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
      const data = await readFile(file);
      res
        .writeHead(200, {
          "Content-Type": mime[path.extname(file)] || "application/octet-stream",
          "Cache-Control": "no-store",
        })
        .end(req.method === "HEAD" ? undefined : data);
    } catch {
      res.writeHead(404).end();
    }
  })
  .listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}${base}/`));
