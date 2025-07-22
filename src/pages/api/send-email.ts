// src/pages/api/send-email.ts
import type { APIRoute } from "astro";
import nodemailer from "nodemailer";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
	let data;

	try {
		data = await request.json();
	} catch {
		return new Response(JSON.stringify({ success: false, error: "Invalid JSON" }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}

	// Check for API key authentication (for n8n)
	const authHeader = request.headers.get("Authorization");
	if (
		import.meta.env.API_SECRET_KEY &&
		(!authHeader || !authHeader.startsWith("Bearer ") || authHeader.split(" ")[1] !== import.meta.env.API_SECRET_KEY)
	) {
		return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
			status: 401,
			headers: { "Content-Type": "application/json" },
		});
	}

	// Extract email data
	const { to, subject, html, from, text } = data;

	if (!to || !subject || (!html && !text)) {
		return new Response(
			JSON.stringify({
				success: false,
				error: "Missing required email fields",
			}),
			{
				status: 400,
				headers: { "Content-Type": "application/json" },
			},
		);
	}

	// Create email transporter
	const transporter = nodemailer.createTransport({
		host: import.meta.env.SMTP_HOST,
		port: parseInt(import.meta.env.SMTP_PORT || "587", 10),
		secure: false,
		auth: {
			user: import.meta.env.SMTP_USER,
			pass: import.meta.env.SMTP_PASS,
		},
		tls: {
			rejectUnauthorized: false,
		},
	});

	// Configure email data
	const mailOptions = {
		from: from || import.meta.env.SMTP_USER || "info@parallaxis.in",
		to,
		subject,
		html,
		text,
	};

	// Send the email directly (no queuing)
	try {
		const info = await transporter.sendMail(mailOptions);

		return new Response(
			JSON.stringify({
				success: true,
				message: "Email sent successfully",
				messageId: info.messageId,
			}),
			{
				status: 200,
				headers: { "Content-Type": "application/json" },
			},
		);
	} catch (error) {
		console.error("Email error:", error);
		return new Response(
			JSON.stringify({
				success: false,
				error: "Failed to send email",
				details: (error as Error).message,
			}),
			{
				status: 500,
				headers: { "Content-Type": "application/json" },
			},
		);
	}
};
