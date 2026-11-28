import { supabase } from "../lib/supabase";
export async function evaluateTranscript({ transcript, title, sessionId }) {
  if (!supabase) throw new Error("Chưa cấu hình Supabase.");
  const { data, error } = await supabase.functions.invoke("ai-evaluate", { body: { transcript, title, sessionId } });
  if (error) throw new Error(error.message || "Không gọi được dịch vụ đánh giá.");
  if (data?.error) throw new Error(data.error);
  return data;
}
export async function askCicero(message, history = []) {
  if (!supabase) throw new Error("Chưa cấu hình Supabase.");
  const { data, error } = await supabase.functions.invoke("ai-assistant", { body: { message, history } });
  if (error) throw new Error(error.message || "Không gọi được trợ lý AI.");
  if (data?.error) throw new Error(data.error);
  return data.reply;
}
