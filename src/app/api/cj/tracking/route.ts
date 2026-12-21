import { NextRequest, NextResponse } from 'next/server';
import { cjClient } from '@/lib/cj-dropshipping';
import { verifySessionToken, ADMIN_COOKIE_NAME } from '@/lib/server-auth';

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const trackingNumber = searchParams.get('number') || 'CJTRK982314991US';

    const trackingData = await cjClient.getTracking(trackingNumber);

    return NextResponse.json({
      success: true,
      data: trackingData,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve tracking data' },
      { status: 500 }
    );
  }
}
