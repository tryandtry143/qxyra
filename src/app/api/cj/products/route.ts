import { NextRequest, NextResponse } from 'next/server';
import { cjClient } from '@/lib/cj-dropshipping';
import { verifySessionToken, ADMIN_COOKIE_NAME } from '@/lib/server-auth';

function requireAdmin(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function GET(request: NextRequest) {
  if (!requireAdmin(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';

    const results = await cjClient.searchProducts(query, category);

    return NextResponse.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch CJ products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!requireAdmin(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { cjItem, categoryId } = body;

    if (!cjItem) {
      return NextResponse.json(
        { success: false, error: 'Missing cjItem payload' },
        { status: 400 }
      );
    }

    const convertedProduct = cjClient.convertCJItemToMethmiProduct(cjItem, categoryId || 'c1');

    return NextResponse.json({
      success: true,
      message: `Product "${convertedProduct.name}" imported to QXYRA catalog successfully.`,
      product: convertedProduct,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to import CJ product' },
      { status: 500 }
    );
  }
}
