import { NextRequest, NextResponse } from 'next/server';
import { cjClient } from '@/lib/cj-dropshipping';
import { verifySessionToken, ADMIN_COOKIE_NAME } from '@/lib/server-auth';

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { orderNumber, shippingAddress, items } = body;

    if (!orderNumber || !shippingAddress || !items || !items.length) {
      return NextResponse.json(
        { success: false, error: 'Missing required order forwarding details' },
        { status: 400 }
      );
    }

    const response = await cjClient.createOrder({
      orderNumber,
      shippingAddress,
      items,
    });

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to forward order to CJ Dropshipping' },
      { status: 500 }
    );
  }
}
