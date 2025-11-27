// Simple Node backend using built-in http and fetch to proxy requests to OpenAI
// Usage: set environment variable OPENAI_API_KEY and run `node server.js`

import http from "http";

const PORT = process.env.PORT || 5174;
const OPENAI_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_KEY) {
  console.warn(
    "WARNING: OPENAI_API_KEY is not set. Requests to the OpenAI API will fail until you set it."
  );
}

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      try {
        const parsed = JSON.parse(body || "{}");
        const message = parsed.message || "";

        const payload = {
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: message }],
          max_tokens: 800,
        };

        const r = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${OPENAI_KEY}`,
          },
          body: JSON.stringify(payload),
        });

        const data = await r.json();

        // Attempt to read common reply locations
        const reply =
          data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || "";

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ reply }));
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: String(err) }));
      }
    });

    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Backend listening at http://localhost:${PORT}`);
});
