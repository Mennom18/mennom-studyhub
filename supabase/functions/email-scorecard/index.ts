import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed. Use POST." });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const sendlibertyApiKey = Deno.env.get("SL_API_KEY");
    const senderEmail = Deno.env.get("SL_FROM");

    if (!supabaseUrl || !supabaseAnonKey) {
      console.error("Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variable.");
      return jsonResponse(500, { error: "Server authentication is not configured." });
    }

    if (!sendlibertyApiKey || !senderEmail) {
      console.error("Missing SL_API_KEY or SL_FROM secret.");
      return jsonResponse(500, { error: "Email sending is not configured. Please contact support." });
    }

    const authorization = req.headers.get("Authorization");
    if (!authorization) {
      return jsonResponse(401, { error: "You must be signed in to email a scorecard." });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user?.email) {
      return jsonResponse(401, { error: "Your login session is invalid or has expired. Please sign in again." });
    }

    const payload = await req.json();
    const course = typeof payload.course === "string" ? payload.course.trim() : "";
    const score = Number(payload.score);
    const total = Number(payload.total);
    const percentage = Number(payload.percentage);
    const completedAt = typeof payload.completedAt === "string" ? payload.completedAt : new Date().toISOString();

    if (!course || course.length > 160) {
      return jsonResponse(400, { error: "A valid course name is required." });
    }
    if (!Number.isInteger(score) || !Number.isInteger(total) || total < 1 || total > 100 || score < 0 || score > total) {
      return jsonResponse(400, { error: "The score or total question count is invalid." });
    }
    if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
      return jsonResponse(400, { error: "The percentage is invalid." });
    }

    const htmlEntities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    const safeCourse = course.replace(/[&<>"']/g, (character) => htmlEntities[character] ?? character);
    const formattedDate = new Date(completedAt).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Africa/Lagos",
    });
    const roundedPercentage = Math.round(percentage);
    const subject = `Your MENNOM STUDYHUB CBT scorecard – ${course}`;
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#202124;line-height:1.6">
        <h2 style="color:#176b45">MENNOM STUDYHUB</h2>
        <h3>CBT Practice Scorecard</h3>
        <p>Hello,</p>
        <p>Here is a copy of your CBT practice result.</p>
        <div style="border:1px solid #e5e7eb;border-radius:10px;padding:18px;margin:18px 0">
          <p><strong>Course:</strong> ${safeCourse}</p>
          <p><strong>Score:</strong> ${score} / ${total}</p>
          <p><strong>Percentage:</strong> ${roundedPercentage}%</p>
          <p><strong>Completed:</strong> ${formattedDate}</p>
        </div>
        <p>Keep practising and improving. Thank you for using MENNOM STUDYHUB.</p>
      </div>
    `;
    const text = [
      "MENNOM STUDYHUB – CBT Practice Scorecard",
      "",
      `Course: ${course}`,
      `Score: ${score} / ${total}`,
      `Percentage: ${roundedPercentage}%`,
      `Completed: ${formattedDate}`,
      "",
      "Keep practising and improving. Thank you for using MENNOM STUDYHUB.",
    ].join("\n");

    const emailResponse = await fetch("https://sendliberty.com/api/send", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${sendlibertyApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `MENNOM STUDYHUB <${senderEmail}>`,
        to: user.email,
        subject,
        html,
        text,
      }),
    });

    const responseBody = await emailResponse.json().catch(() => ({}));
    if (!emailResponse.ok) {
      console.error("Sendliberty email request failed:", emailResponse.status, responseBody);
      const message = typeof responseBody?.error === "string"
        ? responseBody.error
        : typeof responseBody?.message === "string"
          ? responseBody.message
          : "The email provider could not send your scorecard. Please try again later.";
      return jsonResponse(emailResponse.status >= 500 ? 502 : emailResponse.status, { error: message });
    }

    return jsonResponse(200, {
      success: true,
      message: `Your scorecard has been sent to ${user.email}.`,
      recipient: user.email,
      provider: "sendliberty",
    });
  } catch (error) {
    console.error("email-scorecard error:", error);
    return jsonResponse(500, { error: "Something went wrong while sending your scorecard. Please try again." });
  }
});
