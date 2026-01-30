'use client';

import { useState } from 'react';
import CreatePostForm from './CreatePostForm';
import PostList from './PostList';

export default function PostsPageClient({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <>
      <CreatePostForm onPostCreated={handlePostCreated} />
      <PostList posts={posts} onPostsChange={setPosts} />
    </>
  );
}
