const http = require("node:http");

const PORT = Number(process.env.PORT || 3001);
const startedAt = new Date().toISOString();

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");

  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: "ok", startedAt }));
  }

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      name: "devsecops-demo-app",
      message: "Hello from the DevSecOps pipeline!",
      version: process.env.APP_VERSION || "1.0.0"
    }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on ${PORT}`);
});

module.exports = server;