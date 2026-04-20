import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';
import { isCrisis } from '@/lib/crisis';

export async function GET() {
  try {
    const posts = await db.post.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { displayName: true }
        },
        _count: {
          select: { reactions: true }
        }
      },
      take: 50,
    });

    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch community feed' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { content } = await req.json();

    if (!content || content.trim().length < 5) {
      return NextResponse.json({ error: 'Post must be at least 5 characters' }, { status: 400 });
    }

    // Crisis check for public safety
    if (isCrisis(content)) {
      return NextResponse.json({ 
        error: 'Safety Alert', 
        message: 'Your post contains sensitive content. To keep the community safe, please reach out via our private Serene Chat for immediate support.' 
      }, { status: 400 });
    }

    const post = await db.post.create({
      data: {
        userId: user.id,
        content: content.trim(),
      },
      include: {
        user: { select: { displayName: true } }
      }
    });

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
