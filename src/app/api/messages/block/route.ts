import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';

export async function POST(req: Request) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { targetUserId } = await req.json();

    if (user.id === targetUserId) {
      return NextResponse.json({ error: 'Cannot block yourself' }, { status: 400 });
    }

    await db.block.upsert({
      where: {
        blockerId_blockedId: { blockerId: user.id, blockedId: targetUserId }
      },
      update: {},
      create: { blockerId: user.id, blockedId: targetUserId }
    });

    // Optionally delete current conversations
    await db.conversation.deleteMany({
      where: {
        OR: [
          { user1Id: user.id, user2Id: targetUserId },
          { user1Id: targetUserId, user2Id: user.id }
        ]
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to block user' }, { status: 500 });
  }
}
