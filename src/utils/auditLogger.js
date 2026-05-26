import { supabase } from "../services/supabase";

export const logAudit = async (userId, action, metadata = {}) => {
  await supabase.from("audit_logs").insert({
    user_id: userId,
    action,
    metadata,
  });
};
