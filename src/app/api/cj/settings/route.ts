import { NextRequest, NextResponse } from 'next/server';
import { cjClient, defaultCJConfig } from '@/lib/cj-dropshipping';
import { verifySessionToken, ADMIN_COOKIE_NAME } from '@/lib/server-auth';

let activeConfig = { ...defaultCJConfig };

function requireAdmin(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function GET(request: NextRequest) {
  if (!requireAdmin(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({
    success: true,
    config: activeConfig,
  });
}

export async function POST(request: NextRequest) {
  if (!requireAdmin(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    activeConfig = {
      ...activeConfig,
      ...body,
    };
    cjClient.updateConfig(activeConfig);

    return NextResponse.json({
      success: true,
      message: 'CJ Dropshipping configuration updated successfully',
      config: activeConfig,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}
