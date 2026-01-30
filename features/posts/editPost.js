'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { randomUUID } from 'crypto';

// CREATE - 게시글 생성
export async function createPost(data) {
  try {
    const params = {
      post_id: randomUUID(),
      title: data.title,
      content: data.content,
    };

    const post = await prisma.posts.create({
      data: params,
    });

    console.log('생성하는 데이터: ', params);

    revalidatePath('/posts');
    return { success: true, post };
  } catch (error) {
    console.error('게시글 생성 오류:', error);
    return { success: false, error: error.message };
  }
}

// UPDATE - 게시글 수정
export async function updatePost(post_id, data) {
  try {
    const post = await prisma.posts.update({
      where: { post_id },
      data: {
        title: data.title,
        content: data.content,
      },
    });
    revalidatePath('/posts');
    return { success: true, post };
  } catch (error) {
    console.error('게시글 수정 오류:', error);
    return { success: false, error: error.message };
  }
}

// DELETE - 게시글 삭제
export async function deletePost(post_id) {
  try {
    await prisma.posts.delete({
      where: { post_id },
    });
    revalidatePath('/posts');
    return { success: true };
  } catch (error) {
    console.error('게시글 삭제 오류:', error);
    return { success: false, error: error.message };
  }
}
