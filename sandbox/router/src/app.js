import express from "express";
import morgan from "morgan";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();
app.use(morgan("combined"));

app.get("/api/status/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/status/readyz", (req, res) => {
  res.status(200).json({ status: "ready" });
});

const proxies = {};

function getProxy(sandboxId) {
  const target = `http://sandbox-service-${sandboxId}`; // Construct target URL based on sandboxId

  if (!proxies[sandboxId]) {
    proxies[sandboxId] = createProxyMiddleware({
      target,
      changeOrigin: true,
      ws: true,
      onError: (err, req, res) => {
        console.error(`Error proxying request to ${target}:`, err);
        res.status(500).json({ error: "Proxy error" });
      },
    });
  }
  return proxies[sandboxId];
}

app.use((req, res, next) => {
  console.log("Host:", req.headers.host);
  console.log("URL:", req.url);

  const sandboxId = req.headers.host.split(".")[0];

  console.log("Sandbox ID:", sandboxId);

  return getProxy(sandboxId)(req, res, next);
});

export default app;