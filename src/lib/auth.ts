import { cookies } from 'next/headers';
import db from './db';
import { v4 as uuidv4 } from 'uuid';
import { generateAnonymousName } from './names';

export async function getAnonymousUser() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get('session_id')?.value;

  if (!sessionId) return null;

  let user = await db.user.findUnique({
    where: { anonymousId: sessionId },
  });

  if (!user) {
    user = await db.user.create({
      data: { 
        anonymousId: sessionId,
        displayName: generateAnonymousName()
      },
    });
  } else if (!user.displayName) {
    user = await db.user.update({
      where: { id: user.id },
      data: { displayName: generateAnonymousName() }
    });
  }

  return user;
}
