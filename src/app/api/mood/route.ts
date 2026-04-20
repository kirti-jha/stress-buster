import { NextResponse } from 'next/server';
import { getAnonymousUser } from '@/lib/auth';
import db from '@/lib/db';
import { getMoodSuggestions } from '@/lib/openai';

export async function POST(req: Request) {
  try {
    const user = await getAnonymousUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { moodType, note } = await req.json();

    // 1. Save Mood
    const mood = await db.mood.create({
      data: {
        userId: user.id,
        moodType,
        note,
      },
    });

    // 2. Generate Suggestions based on mood
    const suggestionsText = await getMoodSuggestions(moodType, note);

    // 3. Save Suggestions
    if (suggestionsText) {
      await db.suggestion.create({
        data: {
          userId: user.id,
          content: suggestionsText,
        },
      });
    }

    return NextResponse.json({ mood, suggestions: suggestionsText });

  } catch (error) {
    console.error('Mood API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
