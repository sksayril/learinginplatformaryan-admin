import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text || !String(text).trim()) {
      return NextResponse.json({ translatedText: "" });
    }

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(
      String(text)
    )}`;
    const res = await fetch(url);
    if (!res.ok) {
      return NextResponse.json({ translatedText: "" });
    }
    const data = await res.json();
    const translatedText = Array.isArray(data?.[0])
      ? data[0].map((item: [string]) => item[0]).join("")
      : "";

    return NextResponse.json({ translatedText });
  } catch {
    return NextResponse.json({ translatedText: "" });
  }
}
