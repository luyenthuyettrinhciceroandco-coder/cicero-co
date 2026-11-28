import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
  try {
    const auth = req.headers.get("Authorization");
    if (!auth) return Response.json({ error: "Bạn cần đăng nhập." }, { status: 401, headers: cors });
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) return Response.json({ error: "Phiên đăng nhập không hợp lệ." }, { status: 401, headers: cors });
    const { transcript, title = "Bài thuyết trình", sessionId } = await req.json();
    if (typeof transcript !== "string" || transcript.trim().length < 80 || transcript.length > 24000) return Response.json({ error: "Bản chép lời cần có ít nhất 80 ký tự và không vượt quá 24.000 ký tự." }, { status: 400, headers: cors });
    const key = Deno.env.get("OPENAI_API_KEY");
    if (!key) return Response.json({ error: "Máy chủ chưa cấu hình dịch vụ AI." }, { status: 503, headers: cors });
    const prompt = `Bạn là chuyên gia huấn luyện thuyết trình tiếng Việt. Đánh giá công bằng, mang tính giáo dục, không suy diễn dữ liệu không có. Chỉ đánh giá nội dung, logic, cấu trúc, cách diễn đạt và từ đệm từ bản chép lời. Không được chấm ánh mắt, tư thế, cử chỉ, biểu cảm, âm lượng hay chất lượng giọng vì không có dữ liệu hình/âm thanh thô. Nếu không đủ bằng chứng, ghi rõ không thể đánh giá. Trả JSON với overall_score (0-100), rubric gồm content_logic, clarity, structure, filler_words (mỗi mục {score 0-100, comment}), strengths array, improvements array, limitations array, summary string. Chủ đề: ${String(title).slice(0,120)}. Bản chép lời: ${transcript}`;
    const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: Deno.env.get("OPENAI_MODEL") ?? "gpt-4o-mini", temperature: 0.2, response_format: { type: "json_object" }, messages: [{ role: "system", content: "Chỉ trả JSON hợp lệ, không thêm markdown." }, { role: "user", content: prompt }] }) });
    if (!response.ok) throw new Error(`AI provider error: ${response.status}`);
    const payload = await response.json();
    const result = JSON.parse(payload.choices?.[0]?.message?.content ?? "{}");
    const { error: saveError } = await supabase.from("evaluations").insert({ user_id: user.id, session_id: sessionId ?? null, model: Deno.env.get("OPENAI_MODEL") ?? "gpt-4o-mini", overall_score: result.overall_score, rubric: result.rubric ?? {}, strengths: result.strengths ?? [], improvements: result.improvements ?? [], limitations: result.limitations ?? [] });
    if (saveError) console.error("Could not persist evaluation", saveError.message);
    return Response.json({ ...result, model: Deno.env.get("OPENAI_MODEL") ?? "gpt-4o-mini", scope: "transcript_only", saved: !saveError }, { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (error) { console.error(error); return Response.json({ error: "Không thể hoàn tất đánh giá lúc này. Vui lòng thử lại sau." }, { status: 500, headers: cors }); }
});
