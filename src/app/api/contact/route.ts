import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, businessType, country, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address format" },
        { status: 400 }
      );
    }

    // Configurable email provider integration placeholder (e.g. Resend, Sendgrid, Postmark)
    const emailProviderApiKey = process.env.EMAIL_API_KEY;
    const recipientEmail = process.env.CONCIERGE_EMAIL || "concierge@mustangwine.np";

    // Log inquiry for server audit
    console.log("[MUSTANG Estate Inquiry Received]:", {
      timestamp: new Date().toISOString(),
      name,
      email,
      businessType: businessType || "general",
      country: country || "unspecified",
      messageLength: message.length,
      targetRecipient: recipientEmail,
      hasApiKeyConfigured: !!emailProviderApiKey,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your allocation inquiry has been recorded by MUSTANG Estate.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[MUSTANG Contact API Error]:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error occurred while recording inquiry." },
      { status: 500 }
    );
  }
}
