// Netlify Function: ส่งต่อคำขอไปยัง Anthropic API โดยเก็บ API key ไว้ฝั่งเซิร์ฟเวอร์
export default async (req) => {
  if (req.method !== "POST") return new Response("POST only", { status: 405 });
  const code = process.env.ACCESS_CODE; // (ไม่บังคับ) รหัสเข้าใช้งาน กันคนอื่นใช้โควตา
  if (code && req.headers.get("x-access-code") !== code)
    return new Response("unauthorized", { status: 401 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new Response("missing ANTHROPIC_API_KEY", { status: 500 });
  let b;
  try { b = await req.json(); } catch { return new Response("bad json", { status: 400 }); }
  const prompt = String(b.prompt || "").slice(0, 20000);
  const imgs = (Array.isArray(b.images) ? b.images : []).slice(0, 5);
  const content = [
    ...imgs.map((d) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: String(d) } })),
    { type: "text", text: prompt },
  ];
  const up = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.CLAUDE_MODEL || "claude-sonnet-5-5",
      max_tokens: 4000,
      stream: true, // สตรีมกลับทันที ไม่ให้ชนเวลาจำกัด 10 วินาที
      system: "ตอบเป็น JSON เท่านั้น ห้ามมีข้อความอื่นหรือ markdown",
      messages: [{ role: "user", content }],
    }),
  });
  if (!up.ok) return new Response(await up.text(), { status: up.status });
  return new Response(up.body, { headers: { "content-type": "text/event-stream", "cache-control": "no-cache" } });
};
export const config = { path: "/api/ai" };
