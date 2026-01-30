'use client';

import { useState } from 'react';
import { createPost } from '@/features/posts/editPost';

export default function CreatePostForm({ onPostCreated }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    const result = await createPost(formData);
    setIsSubmitting(false);

    if (result.success) {
      alert('게시글이 작성되었습니다!');
      setFormData({ title: '', content: '' });
      setIsOpen(false);
      if (onPostCreated) {
        onPostCreated(result.post);
      }
    } else {
      alert('작성 실패: ' + result.error);
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', content: '' });
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full mb-6 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition shadow-md">
        ✏️ 새 게시글 작성
      </button>
    );
  }

  return (
    <div className="mb-6 border rounded-lg p-6 bg-white shadow-lg">
      <h2 className="text-xl font-bold text-gray-900 mb-4">새 게시글 작성</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            제목 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="제목을 입력하세요"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            내용 <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="내용을 입력하세요"
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isSubmitting}
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed">
            {isSubmitting ? '작성 중...' : '작성하기'}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="px-6 py-2 bg-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-400 transition disabled:cursor-not-allowed">
            취소
          </button>
        </div>
      </form>
    </div>
  );
}
