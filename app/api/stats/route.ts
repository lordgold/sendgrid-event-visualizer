import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const date = searchParams.get('date') ?? '';
  const url = `${process.env.EVENTS_API_BASE_URL}/stats${date ? `?date=${date}` : ''}`;

  try {
    const res = await fetch(url, {
      headers: { 'x-api-key': process.env.EVENTS_API_KEY! },
      cache: 'no-store',
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ stats: null, error: 'upstream error' }, { status: 502 });
  }
}
