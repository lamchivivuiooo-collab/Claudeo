// Cloudflare Worker: giấu API key, giới hạn chi phí.
// Cài biến bí mật: OPENROUTER_KEY (Settings → Variables and Secrets → Secret)
// Sửa ALLOWED_ORIGIN thành link GitHub Pages của bạn, vd: https://tenban.github.io
const ALLOWED_ORIGIN = "https://TENBAN.github.io";
const MODEL = "openai/gpt-4o-mini"; // model rẻ, đổi ở đây nếu muốn
const MAX_TOKENS = 500;             // độ dài trả lời tối đa
const MAX_MSGS = 6;                 // số tin nhắn gần nhất được gửi
const MAX_CHARS = 2000;             // độ dài tối đa mỗi tin nhắn
const SYSTEM = "Trả lời ngắn gọn, đúng trọng tâm, bằng ngôn ngữ của người dùng.";

const cors = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
    if (req.headers.get("Origin") !== ALLOWED_ORIGIN)
      return new Response("Forbidden", { status: 403, headers: cors });

    let data;
    try { data = await req.json(); } catch { return new Response("Bad request", { status: 400, headers: cors }); }
    const msgs = (Array.isArray(data.messages) ? data.messages : [])
      .filter(m => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-MAX_MSGS)
      .map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    if (!msgs.length) return new Response("Bad request", { status: 400, headers: cors });

    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.OPENROUTER_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL, stream: true, max_tokens: MAX_TOKENS,
        messages: [{ role: "system", content: SYSTEM }, ...msgs],
      }),
    });
    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, "Content-Type": r.headers.get("Content-Type") || "text/event-stream" },
    });
  },
};
