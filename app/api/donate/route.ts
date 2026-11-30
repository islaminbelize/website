import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { METHOD_LABELS, type DonationMethodId } from "@/lib/donation-methods";

// Escape text a donor typed before putting it into an email.
function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const firstName = esc(body.firstName).slice(0, 100);
    const lastName = esc(body.lastName).slice(0, 100);
    const email =
      typeof body.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
        ? body.email.slice(0, 200)
        : "";
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }
    const frequency = body.frequency === "monthly" ? "monthly" : "one-time";
    const methodId: DonationMethodId =
      typeof body.method === "string" &&
      Object.prototype.hasOwnProperty.call(METHOD_LABELS, body.method)
        ? (body.method as DonationMethodId)
        : "bank";
    const methodLabel = METHOD_LABELS[methodId];

    // Check if required env vars are present
    const requiredEnvVars = [
      "EMAIL_HOST",
      "EMAIL_USER",
      "EMAIL_PASS",
      "EMAIL_FROM_ADDRESS",
    ];
    const missingVars = requiredEnvVars.filter((v) => !process.env[v]);
    if (missingVars.length > 0) {
      console.error("Missing environment variables:", missingVars);
      return NextResponse.json(
        { error: `Server configuration error: Missing ${missingVars.join(", ")}` },
        { status: 500 }
      );
    }

    const htmlContentAdmin = `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #0d9488;">New Donation Request</h2>
        <p><strong>Donor:</strong> ${firstName || "Anonymous"} ${lastName || ""}</p>
        <p><strong>Email:</strong> ${esc(email) || "Not provided"}</p>
        <p><strong>Amount:</strong> $${amount}</p>
        <p><strong>Frequency:</strong> ${frequency}</p>
        <p><strong>Method:</strong> ${methodLabel}</p>
        <hr style="border: 1px solid #eee; margin: 20px 0;" />
        <p style="color: #666;">The donor said they are sending this by
        ${methodLabel}. Check that account for a matching payment.</p>
      </div>
    `;

    const htmlContentUser = `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #0d9488;">Thank you for your support!</h2>
        <p>Hello ${firstName || "there"},</p>
        <p>We have noted your ${frequency} gift of <strong>$${amount}</strong> by ${methodLabel}.</p>
        <p>If you have not sent it yet, our details are on the donate page of our website. We will never ask you for your own account details or PIN.</p>
        <p>Your support helps us continue our mission in Belize.</p>
        <p>Best regards,<br><strong>Islamic Dawah Center</strong></p>
      </div>
    `;

    // 1. Send email to Admin
    await sendEmail({
      to: process.env.EMAIL_TO_ADDRESS || "admin@example.com",
      subject: `Donation Request: $${amount} by ${methodLabel} from ${firstName || "Anonymous"}`,
      html: htmlContentAdmin,
    });

    // 2. Send confirmation to Donor (Auto-responder)
    if (email) {
      await sendEmail({
        to: email,
        subject: "Confirmation of your donation request",
        html: htmlContentUser,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending donation email:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
