import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, childAge } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"School App" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "Book Demo Confirmation",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2>Hi ${name},</h2>
          <p>Thank you for booking a demo session for your ${childAge}-year-old child.</p>
          <p>We'll reach out soon with details!</p>
          <br/>
          <p>Best regards,<br/>School Team</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    // Return a JSON serializable response – avoid sending the full `info` object
    return NextResponse.json({
      success: true,
      message: "Email sent successfully!",
      messageId: info?.messageId ?? null,
    });
  } catch (error) {
    console.error(error);
    const errMsg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ success: false, message: "Failed to send email", error: errMsg }, { status: 500 });
  }
}
