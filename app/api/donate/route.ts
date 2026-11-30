import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, amount, frequency } = body;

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
        <p><strong>Email:</strong> ${email || "Not provided"}</p>
        <p><strong>Amount:</strong> $${amount}</p>
        <p><strong>Frequency:</strong> ${frequency}</p>
        <hr style="border: 1px solid #eee; margin: 20px 0;" />
        <p style="color: #666;">The donor said they are sending this by bank
        transfer to the Center's account. Check the account for a matching
        payment.</p>
      </div>
    `;

    const htmlContentUser = `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #0d9488;">Thank you for your support!</h2>
        <p>Hello ${firstName || "there"},</p>
        <p>We have noted your ${frequency} gift of <strong>$${amount}</strong>.</p>
        <p>If you have not made the transfer yet, our bank details are on the donate page of our website. We will never ask you for your own account details.</p>
        <p>Your support helps us continue our mission in Belize.</p>
        <p>Best regards,<br><strong>Islamic Dawah Center</strong></p>
      </div>
    `;

    // 1. Send email to Admin
    await sendEmail({
      to: process.env.EMAIL_TO_ADDRESS || "admin@example.com",
      subject: `Donation Request: $${amount} from ${firstName || "Anonymous"}`,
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
