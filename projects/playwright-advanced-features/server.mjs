import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uiRoot = path.join(__dirname, "ui");
const port = Number(process.env.PORT ?? 4401);

const metricsPayload = {
  source: "live",
  blockers: 1,
  releasesToday: 3,
  flakyTests: 2,
  stability: "96%",
};

const healthPayload = {
  status: "ok",
  service: "advanced-playwright-demo",
};

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
};

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url ?? "/", `http://${request.headers.host}`);

  if (requestUrl.pathname === "/api/metrics") {
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(metricsPayload));
    return;
  }

  if (requestUrl.pathname === "/api/health") {
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(healthPayload));
    return;
  }

  const targetPath =
    requestUrl.pathname === "/" ? "/login.html" : requestUrl.pathname;
  const filePath = path.join(uiRoot, targetPath);

  try {
    const file = await readFile(filePath);
    const extension = path.extname(filePath);

    response.writeHead(200, {
      "content-type": contentTypes[extension] ?? "text/plain; charset=utf-8",
    });
    response.end(file);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Advanced Playwright demo available at http://127.0.0.1:${port}`);
});

