import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      phone: data.phone,
      business_name: data.businessName,
      selected_plan: data.selectedPlan,
      message: data.message,
    });
    if (error) {
      console.error("contact submission insert failed", error.message);
      return { ok: false };
    }
    if (data.trap) return { ok: true }; // a bot: stored, not emailed
    await notifyOwner(
      {
        subject: "New contact form message",
        text: `Name: ${data.name}\nPhone: ${data.phone}\nBusiness: ${data.businessName || "-"}\nPlan: ${data.selectedPlan || "-"}\n\n${data.message || "(no message)"}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true };
  });
