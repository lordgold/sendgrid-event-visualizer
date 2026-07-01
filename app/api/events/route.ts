import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const params = new URLSearchParams();
  ['date', 'filter', 'limit'].forEach(k => {
    const v = searchParams.get(k);
    if (v) params.set(k, v);
  });

  const url = `${process.env.EVENTS_API_BASE_URL}/events?${params}`;
  try {
    const res = await fetch(url, {
      headers: { 'x-api-key': process.env.EVENTS_API_KEY! },
      cache: 'no-store',
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ events: [], error: 'upstream error' }, { status: 502 });
  }
}
