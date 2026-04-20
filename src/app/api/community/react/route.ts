import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';

export async function POST(req: Request) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { postId } = await req.json();

    // Check if user already reacted (to prevent spam)
    const existing = await db.reaction.findFirst({
      where: { postId, userId: user.id }
    });

    if (existing) {
      await db.reaction.delete({ where: { id: existing.id } });
      return NextResponse.json({ action: 'removed' });
    }

    await db.reaction.create({
      data: { postId, userId: user.id, type: 'HEART' }
    });

    return NextResponse.json({ action: 'added' });
  } catch (error) {
    return NextResponse.json({ error: 'Reaction failed' }, { status: 500 });
  }
}
