import { NextRequest, NextResponse } from 'next/server';

const UPSTREAM =
  process.env.DEVNET_RPC_UPSTREAM ||
  'https://devnet.helius-rpc.com/?api-key=047b7abe-34b9-464d-96e1-fd5682d2c117';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const upstream = await fetch(UPSTREAM, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  const text = await upstream.text();
  return new NextResponse(text, {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json' },
  });
}