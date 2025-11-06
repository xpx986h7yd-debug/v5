import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,      // ex: smtp.ionos.fr
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,    // ex: contact@nightvisionclub.com
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Night Vision Site" <${process.env.SMTP_USER}>`,
      to: [
        "contact@nightvisionclub.com",
        "marco@nightvisionclub.com",
        "gaetan@nightvisionclub.com",
      ],
      subject: "Nouveau message – Fiche contact",
      replyTo: email,
      text: `Nom: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${(message || "").replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
