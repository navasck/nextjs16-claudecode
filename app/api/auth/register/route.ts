import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-in-production';

const EXISTING_EMAILS = ['demo@example.com', 'admin@example.com'];

export async function POST(request: NextRequest) {
  const { name, email, password } = await request.json();

  if (EXISTING_EMAILS.includes(email.toLowerCase())) {
    return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 });
  }

  const user = { id: randomUUID(), name, email };

  const token = jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const response = NextResponse.json({ user }, { status: 201 });

  response.cookies.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24,
    path: '/',
  });

  return response;
}
