'use client';

import { useState } from 'react';
import { updatePost, deletePost } from '@/features/posts/editPost';

export default function PostList({ posts, onPostsChange }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', content: '' });

  const handleEdit = (post) => {
    setEditingId(post.post_id);
    setEditForm({ title: post.title, content: post.content });
  };

  const handleUpdate = async (post_id) => {
    const result = await updatePost(post_id, editForm);
    if (result.success) {
      if (onPostsChange) {
        onPostsChange(posts.map((p) => (p.post_id === post_id ? result.post : p)));
      }
      setEditingId(null);
      alert('수정되었습니다!');
    } else {
      alert('수정 실패: ' + result.error);
    }
  };

  const handleDelete = async (post_id) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    const result = await deletePost(post_id);
    if (result.success) {
      if (onPostsChange) {
        onPostsChange(posts.filter((p) => p.post_id !== post_id));
      }
      alert('삭제되었습니다!');
    } else {
      alert('삭제 실패: ' + result.error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ title: '', content: '' });
  };

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.post_id} className="border rounded-lg p-6 shadow-sm bg-white">
          {editingId === post.post_id ? (
            // 수정 모드
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">제목</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">내용</label>
                <textarea
                  value={editForm.content}
                  onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleUpdate(post.post_id)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">
                  저장
                </button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition">
                  취소
                </button>
              </div>
            </div>
          ) : (
            // 보기 모드
            <>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
                <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>작성일: {new Date(post.created_at).toLocaleString('ko-KR')}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(post)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition">
                    수정
                  </button>
                  <button
                    onClick={() => handleDelete(post.post_id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition">
                    삭제
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      {posts.length === 0 && <div className="text-center py-12 text-gray-500">게시글이 없습니다.</div>}
    </div>
  );
}
