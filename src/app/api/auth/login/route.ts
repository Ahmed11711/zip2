import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const validEmail = process.env.NEXT_PUBLIC_LOGIN_EMAIL || "admin@example.com";
    const validPassword = process.env.NEXT_PUBLIC_LOGIN_PASSWORD || "password123";

    if (email === validEmail && password === validPassword) {
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ message: "Bad request" }, { status: 400 });
  }
}



