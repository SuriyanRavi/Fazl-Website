import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, message } = body;

    // Basic server-side validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Name is required" },
        { status: 400 }
      );
    }

    if (!phone || !phone.trim()) {
      return NextResponse.json(
        { success: false, error: "Contact number is required" },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { success: false, error: "Please select a service option" },
        { status: 400 }
      );
    }

    // TODO: client to integrate with CRM, email provider (e.g. Resend, SendGrid), or Slack webhook
    // Example:
    // await sendEmail({
    //   to: "hello@fazl.sg",
    //   subject: `New Lead: ${name} (${service})`,
    //   body: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nMessage: ${message}`,
    // });

    console.log("Form submission received:", {
      name,
      phone,
      email,
      service,
      message,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Lead successfully submitted. We will contact you within 15 minutes!",
    });
  } catch (error) {
    console.error("API contact error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again or WhatsApp us directly." },
      { status: 500 }
    );
  }
}
