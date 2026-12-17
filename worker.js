// Cloudflare Worker v2: giấu API key + giới hạn chi phí + hỗ trợ tóm tắt hội thoại.
// Secret cần có: OPENROUTER_KEY
// Sửa ALLOWED_ORIGIN thành link GitHub Pages của bạn, vd: https://tenban.github.io
const ALLOWED_ORIGIN = "https://lamchivivuiooo-collab.github.io";
const MODEL = "openai/gpt-4o-mini";
const MAX_TOKENS = 500;      // trả lời tối đa
const SUM_TOKENS = 120;      // tóm tắt tối đa
const MAX_MSGS = 4;          // chỉ nhận 4 tin gần nhất
const MAX_CHARS = 2000;      // mỗi tin tối đa
const MAX_SUMMARY = 700;     // bản tóm tắt tối đa (ký tự)
const SYSTEM = "Trả lời ngắn gọn, đúng trọng tâm, bằng ngôn ngữ của người dùng.";
// Các chế độ (lấy cảm hứng từ skill understand-explain / understand-onboard). Chỉ nhận tên chế độ, không nhận prompt từ client.
const MODES = {
  chat: SYSTEM,
  explain: "Bạn là người giải thích code. Với đoạn code/khái niệm người dùng đưa, trả lời ngắn gọn theo khung: 1) Mục đích, 2) Cách hoạt động (các phần chính), 3) Đầu vào/đầu ra, 4) Lưu ý hoặc lỗi dễ gặp. Dùng ngôn ngữ đơn giản, giải thích thuật ngữ khó (closure, generic, decorator...) khi xuất hiện. Dùng ngôn ngữ của người dùng.",
  learn: "Bạn là người hướng dẫn học nhanh. Với chủ đề/dự án người dùng nêu, đưa lộ trình ngắn: tổng quan 2 câu, các khái niệm chính theo thứ tự nên học, và bước đầu tiên nên làm. Ngắn gọn, đánh số, dùng ngôn ngữ của người dùng.",
};

const cors = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const clean = a => (Array.isArray(a) ? a : [])
  .filter(m => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
  .map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
const call = (env, body) => fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: "Bearer " + env.OPENROUTER_KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ model: MODEL, ...body }),
});

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    // Mở link worker bằng trình duyệt: thấy chữ "Worker OK" là worker đang chạy
    if (req.method === "GET") return new Response("Worker OK" + (env.OPENROUTER_KEY ? " · key đã cài" : " · THIẾU secret OPENROUTER_KEY"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
    if (req.headers.get("Origin") !== ALLOWED_ORIGIN) return new Response("Forbidden", { status: 403, headers: cors });

    let d;
    try { d = await req.json(); } catch { return new Response("Bad request", { status: 400, headers: cors }); }
    const summary = typeof d.summary === "string" ? d.summary.slice(0, MAX_SUMMARY) : "";

    // Chế độ tóm tắt: gộp tóm tắt cũ + các tin cũ thành bản tóm tắt mới (rất ngắn)
    if (d.mode === "summarize") {
      const old = clean(d.messages).slice(0, 4).map(m => (m.role === "user" ? "Người dùng: " : "AI: ") + m.content.slice(0, 600)).join("\n");
      const r = await call(env, {
        max_tokens: SUM_TOKENS,
        messages: [
          { role: "system", content: "Cập nhật bản tóm tắt hội thoại. Giữ lại sự thật, tên, con số, yêu cầu quan trọng. Tối đa 80 từ, không mở đầu thừa." },
          { role: "user", content: "Tóm tắt hiện tại: " + (summary || "(trống)") + "\n\nĐoạn mới:\n" + old },
        ],
      });
      const j = await r.json().catch(() => ({}));
      const s = (j.choices?.[0]?.message?.content || summary).slice(0, MAX_SUMMARY);
      return new Response(JSON.stringify({ summary: s }), { headers: { ...cors, "Content-Type": "application/json" } });
    }

    const msgs = clean(d.messages).slice(-MAX_MSGS);
    if (!msgs.length) return new Response("Bad request", { status: 400, headers: cors });
    const sys = (MODES[d.persona] || SYSTEM) + (summary ? "\n\nTóm tắt cuộc trò chuyện trước đó: " + summary : "");
    const r = await call(env, { stream: true, max_tokens: MAX_TOKENS, messages: [{ role: "system", content: sys }, ...msgs] });
    return new Response(r.body, { status: r.status, headers: { ...cors, "Content-Type": r.headers.get("Content-Type") || "text/event-stream" } });
  },
};
