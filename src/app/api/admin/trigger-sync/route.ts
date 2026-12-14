import { createHash, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { syncAllFeeds, syncCompanyFeedOnce } from '@/lib/ingestion';

export const dynamic = 'force-dynamic';

// Compares in constant time, so response timing can't reveal how much of the key matched.
// Hashing first gives both sides the same length, which timingSafeEqual requires.
function keysMatch(provided: string | undefined, expected: string): boolean {
  if (!provided) return false;
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(provided), digest(expected));
}


export async function POST(request: NextRequest) {
  try {
    const adminKey = process.env.ADMIN_API_KEY;
    if (!adminKey) {
      return NextResponse.json(
        { success: false, error: 'Sync is disabled: ADMIN_API_KEY is not set on the server' },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const providedKey = request.headers.get('authorization')?.replace('Bearer ', '').trim();

    if (!keysMatch(providedKey, adminKey)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Invalid Admin API Key' },
        { status: 401 }
      );
    }

    const companyId = searchParams.get('companyId');

    let results;
    if (companyId) {
      const res = await syncCompanyFeedOnce(companyId);
      results = [res];
    } else {
      results = await syncAllFeeds();
    }

    const totalNewArticles = results.reduce((acc, curr) => acc + curr.newArticlesInserted, 0);

    return NextResponse.json({
      success: true,
      message: 'RSS sync triggered and completed successfully',
      stats: {
        totalFeedsProcessed: results.length,
        totalNewArticlesInserted: totalNewArticles,
        totalFeedsFailed: results.filter((result) => result.error).length,
      },
      details: results,
    });
  } catch (error: any) {
    console.error('Error triggering RSS sync:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to trigger RSS sync', details: error.message },
      { status: 500 }
    );
  }
}
