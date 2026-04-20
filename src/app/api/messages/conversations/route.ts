import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';

export async function GET() {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    // Fetch conversations where user is either user1 or user2
    const conversations = await db.conversation.findMany({
      where: {
        OR: [
          { user1Id: user.id },
          { user2Id: user.id }
        ]
      },
      include: {
        user1: { select: { displayName: true, id: true } },
        user2: { select: { displayName: true, id: true } },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    return NextResponse.json(conversations);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { targetUserId } = await req.json();

    if (user.id === targetUserId) {
      return NextResponse.json({ error: 'Cannot chat with yourself' }, { status: 400 });
    }

    // Sort IDs to ensure unique conversation record
    const [u1, u2] = [user.id, targetUserId].sort();

    // Check if blocked
    const wasBlocked = await db.block.findFirst({
      where: {
        OR: [
          { blockerId: u1, blockedId: u2 },
          { blockerId: u2, blockedId: u1 }
        ]
      }
    });

    if (wasBlocked) {
      return NextResponse.json({ error: 'Connection unavailable' }, { status: 403 });
    }

    const conversation = await db.conversation.upsert({
      where: {
        user1Id_user2Id: { user1Id: u1, user2Id: u2 }
      },
      update: {},
      create: { user1Id: u1, user2Id: u2 }
    });

    return NextResponse.json(conversation);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to start conversation' }, { status: 500 });
  }
}
