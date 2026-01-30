'use server';

import { prisma } from '@/lib/prisma';

export async function getPosts() {
  const posts = await prisma.posts.findMany({ orderBy: { created_at: 'desc' } });
  return posts;
}
