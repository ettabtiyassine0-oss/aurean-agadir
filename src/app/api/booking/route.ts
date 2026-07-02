import { NextRequest, NextResponse } from "next/server";

/**
 * Booking inquiry endpoint.
 *
 * CURRENT BEHAVIOR (placeholder, safe to ship as-is for a demo/staging site):
 *   Validates the submitted fields and logs the inquiry server-side.
 *   Returns success so the UI flow can be fully tested end-to-end.
 *
 * WHAT STILL NEEDS TO HAPPEN BEFORE THIS GOES LIVE FOR REAL GUESTS:
 *   This does NOT yet send an email, write to a database, or notify
 *   reservations staff. Hooking that up requires credentials only the
 *   resort/client can provide — e.g. a Resend/SendGrid API key, or
 *   direct integration with whatever PMS (property management system)
 *   the resort uses for reservations. See the TODO block below for the
 *   exact lines to replace once those credentials exist.
 */

interface BookingPayload {
  arrival?: string;
  departure?: string;
  guests?: string;
  suite?: string;
  name?: string;
  email?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: BookingPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request format." }, { status: 400 });
  }

  const { arrival, departure, guests, suite, name, email } = body;

  // Server-side validation — never trust the client alone.
  if (!name || name.trim().length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!arrival || !departure) {
    return NextResponse.json(
      { error: "Please select both arrival and departure dates." },
      { status: 400 }
    );
  }
  if (new Date(departure) <= new Date(arrival)) {
    return NextResponse.json(
      { error: "Departure date must be after the arrival date." },
      { status: 400 }
    );
  }

  // TODO (requires client-provided credentials): replace this console.log
  // with a real notification. Two common options:
  //
  // OPTION A — Email via Resend (recommended, simplest for a small resort):
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "Azurean Agadir <reservations@azurean-agadir.com>",
  //     to: "reservations@azurean-agadir.com",
  //     subject: `New booking inquiry from ${name}`,
  //     html: `<p>${name} (${email}) requests ${arrival} → ${departure}, ${guests} guest(s), suite: ${suite || "any"}</p>`,
  //   });
  //
  // OPTION B — Write to a database (Supabase, Postgres, Airtable, etc.)
  //   for the resort's own dashboard to review inquiries.
  //
  // Until one of these is wired up, submitted inquiries are NOT actually
  // reaching anyone at the resort — they only appear in server logs.
  console.log("[Booking inquiry received]", {
    name,
    email,
    arrival,
    departure,
    guests,
    suite,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}
