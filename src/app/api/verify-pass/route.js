import { NextResponse } from "next/server";
import registrations from "@/data/registrations.json";

function normalizePhone(p) {
  if (!p) return "";
  let digits = String(p).replace(/\D/g, "");
  if (digits.startsWith("92") && digits.length >= 12) {
    digits = digits.slice(2);
  }
  if (digits.startsWith("0") && digits.length >= 11) {
    digits = digits.slice(1);
  }
  if (digits.length > 10) {
    digits = digits.slice(-10);
  }
  return digits;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawPhone = searchParams.get("phone") || "";
  const norm = normalizePhone(rawPhone);

  if (!norm || norm.length < 9) {
    return NextResponse.json(
      {
        success: false,
        message: "برائے مہربانی درست واٹس ایپ نمبر درج کریں۔ (Please enter a valid WhatsApp number)",
      },
      { status: 400 }
    );
  }

  const matches = registrations.filter((r) => r.normPhone === norm);

  if (!matches || matches.length === 0) {
    return NextResponse.json({
      success: false,
      message: "اس واٹس ایپ نمبر پر کوئی رجسٹریشن نہیں ملی۔ صرف رجسٹرڈ شرکاء ہی پاس حاصل کر سکتے ہیں۔",
    });
  }

  return NextResponse.json({
    success: true,
    count: matches.length,
    attendees: matches.map((m) => ({
      id: m.id,
      name: m.name,
      area: m.area,
      community: m.community,
    })),
  });
}

