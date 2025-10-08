import React, { useState } from 'react';
import { createBlog } from '../api/blogApi';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export default function PostModal({ open, onClose, onCreated }: Props){
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!title.trim() || !author.trim() || !description.trim()) return;
    setLoading(true);
    try {
      await createBlog({ title, author, description });
      setTitle(''); setAuthor(''); setDescription('');
      onCreated();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to create blog. Check console.');
    } 
      setLoading(false);
    
  };

  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">Post New Blog</h2>
        <form onSubmit={submit}>
          <label className="block mb-2 text-sm">Title</label>
          <input value={title} onChange={(e)=>setTitle(e.target.value)}
            className="w-full border rounded-md px-3 py-2 mb-3" required />

          <label className="block mb-2 text-sm">Author Name</label>
          <input value={author} onChange={(e)=>setAuthor(e.target.value)}
            className="w-full border rounded-md px-3 py-2 mb-3" required />

          <label className="block mb-2 text-sm">Description</label>
          <textarea value={description} onChange={(e)=>setDescription(e.target.value)}
            rows={6} className="w-full border rounded-md px-3 py-2 mb-3" required />

          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border" >Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-md bg-blue-600 text-white" >
              {loading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
