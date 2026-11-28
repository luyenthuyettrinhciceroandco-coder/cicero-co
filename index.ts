const cors = { "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
  const auth = req.headers.get("Authorization");
  if (!auth) return Response.json({ error: "Bạn cần đăng nhập." }, { status: 401, headers: cors });
  try {
    const { message, history = [] } = await req.json();
    if (typeof message !== "string" || message.trim().length < 1 || message.length > 5000) return Response.json({ error: "Tin nhắn không hợp lệ." }, { status: 400, headers: cors });
    const key = Deno.env.get("OPENAI_API_KEY");
    if (!key) return Response.json({ error: "Máy chủ chưa cấu hình AI." }, { status: 503, headers: cors });
    const safeHistory = Array.isArray(history) ? history.slice(-8).filter((x) => ["user","assistant"].includes(x?.role) && typeof x?.content === "string").map((x) => ({ role:x.role, content:x.content.slice(0,3000) })) : [];
    const r = await fetch("https://api.openai.com/v1/chat/completions", { method:"POST", headers:{ Authorization:`Bearer ${key}`, "Content-Type":"application/json" }, body:JSON.stringify({ model:Deno.env.get("OPENAI_MODEL") ?? "gpt-4o-mini", messages:[{ role:"system", content:"Bạn là trợ lý Cicero&Co, hướng dẫn học sinh luyện thuyết trình bằng tiếng Việt thân thiện, rõ ràng, khích lệ và an toàn. Không bịa điểm đánh giá." }, ...safeHistory, { role:"user", content:message }] }) });
    if (!r.ok) throw new Error(`AI provider error ${r.status}`);
    const data = await r.json();
    return Response.json({ reply:data.choices?.[0]?.message?.content ?? "Mình chưa tạo được câu trả lời." }, { headers:cors });
  } catch (e) { console.error(e); return Response.json({ error:"Trợ lý đang bận. Vui lòng thử lại." }, { status:500, headers:cors }); }
});
