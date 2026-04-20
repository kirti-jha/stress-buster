import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';
import { getChatResponse } from '@/lib/openai';
import { isCrisis, HELPLINE_INDIA } from '@/lib/crisis';

export async function POST(req: Request) {
  try {
    const user = await getAnonymousUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await req.json();

    // 1. Check for Crisis
    if (isCrisis(content)) {
      // Log the message even if it's a crisis
      await db.message.create({
        data: {
          userId: user.id,
          content,
          sender: 'USER',
        },
      });

      return NextResponse.json({
        crisis: true,
        helpline: HELPLINE_INDIA,
        response: "I'm concerned about what you're saying. Please reach out to these resources immediately. You're not alone."
      });
    }

    // 2. Save User Message
    await db.message.create({
      data: {
        userId: user.id,
        content,
        sender: 'USER',
      },
    });

    // 3. Get AI Response
    // Fetch last few messages for context
    const history = await db.message.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    const formattedHistory = history.reverse().map(msg => ({
      role: (msg.sender === 'USER' ? 'user' : 'assistant') as 'user' | 'assistant',
      content: msg.content,
    }));

    const aiContent = await getChatResponse(formattedHistory);

    // 4. Save AI Message
    if (aiContent) {
      await db.message.create({
        data: {
          userId: user.id,
          content: aiContent,
          sender: 'AI',
        },
      });
    }

    return NextResponse.json({ response: aiContent });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  const user = await getAnonymousUser();
  if (!user) return NextResponse.json([], { status: 401 });

  const messages = await db.message.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'asc' },
  });

  return NextResponse.json(messages);
}
