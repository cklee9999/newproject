"use server";

import { supabase } from "@/lib/supabase";

export async function submitContactForm(formData: { name: string; name_en?: string; email: string; message: string }) {
  try {
    const { name, name_en, email, message } = formData;

    if (!name || !message) {
      return { success: false, error: "이름과 문의 내용은 필수 항목입니다." };
    }

    const { error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          name_en,
          email,
          message,
        },
      ]);

    if (error) {
      console.error("Supabase insert error:", error);
      return { success: false, error: "서버 오류로 인해 메시지 전송에 실패했습니다." };
    }

    return { success: true };
  } catch (err) {
    console.error("Unexpected error submitting contact form:", err);
    return { success: false, error: "알 수 없는 오류가 발생했습니다." };
  }
}
