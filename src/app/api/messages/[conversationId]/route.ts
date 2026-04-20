import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';
import { isCrisis } from '@/lib/crisis';

export async function GET(
  req: Request,
  { params }: { params: { conversationId: string } }
) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const conversation = await db.conversation.findUnique({
      where: { id: params.conversationId },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
          take: 100
        }
      }
    });

    if (!conversation || (conversation.user1Id !== user.id && conversation.user2Id !== user.id)) {
      return NextResponse.json({ error: 'Unauthorized Access' }, { status: 403 });
    }

    return NextResponse.json(conversation);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function POST(
  req: Request,
  { params }: { params: { conversationId: string } }
) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { content } = await req.json();

    const conversation = await db.conversation.findUnique({
      where: { id: params.conversationId }
    });

    if (!conversation || (conversation.user1Id !== user.id && conversation.user2Id !== user.id)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Crisis check
    if (isCrisis(content)) {
      return NextResponse.json({ 
        error: 'Safety Alert', 
        message: 'Your message contains sensitive content. To keep everyone safe, these keywords are blocked in direct chat. Please use Serene Chat for immediate support.' 
      }, { status: 400 });
    }

    const message = await db.directMessage.create({
      data: {
        conversationId: params.conversationId,
        senderId: user.id,
        content: content.trim()
      }
    });

    // Update conversation updatedAt
    await db.conversation.update({
      where: { id: params.conversationId },
      data: { updatedAt: new Date() }
    });

    return NextResponse.json(message);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
