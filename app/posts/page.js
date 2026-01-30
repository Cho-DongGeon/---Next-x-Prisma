import { getPosts } from '@/features/posts/getPosts';
import PostsPageClient from './PostsPageClient';

export default async function PostPage() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">게시글 목록</h1>
        <p className="text-gray-600">총 {posts.length}개의 게시글</p>
      </div>

      <PostsPageClient initialPosts={posts} />
    </div>
  );
}
