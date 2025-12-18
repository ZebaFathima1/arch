import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const code = body.code || "";
    const backend = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (backend) {
      const res = await fetch(`${backend}/fix`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      return NextResponse.json({ fixed_code: data.fixed_code || "" });
    }

    // Simulate a fix: trim and normalize indentation
    const fixed = code
      .split("\n")
      .map((l: string) => l.replace(/\t/g, "  "))
      .join("\n")
      .trim();
    return NextResponse.json({ fixed_code: fixed });
  } catch (e) {
    return NextResponse.json({ fixed_code: "" }, { status: 500 });
  }
}
