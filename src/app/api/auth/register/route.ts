import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const required = [
      'email','password','confirm_password','first_name','last_name','role','plan'
    ];
    for (const k of required) {
      if (!body?.[k]) {
        return NextResponse.json({ message: `Missing field: ${k}` }, { status: 400 });
      }
    }
    if (body.password !== body.confirm_password) {
      return NextResponse.json({ message: 'Passwords do not match' }, { status: 400 });
    }

    // Simulated success (plug into real backend here)
    return NextResponse.json({ ok: true, id: 'user_' + Date.now() });
  } catch (e) {
    return NextResponse.json({ message: 'Bad request' }, { status: 400 });
  }
}






