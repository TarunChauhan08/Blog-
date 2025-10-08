import { useEffect, useState } from "react";
import { getBlogById, updateBlog, deleteBlog } from "../api/blogApi";
import type { Blog } from "../types/blog";
import Loading from "./Loading";
import { formatDate } from "../utils/date";

interface Props {
  id: string | null;
  open: boolean;
  onClose: () => void;
  onUpdated: () => void;
}

export default function DetailsModal({ id, open, onClose, onUpdated }: Props) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

 useEffect(() => {
  if (!open || !id) return;

  const fetch = async () => {
    try {
      setLoading(true);
      const res = await getBlogById(id);
      setBlog(res.data);
      setTitle(res.data.title);
      setAuthor(res.data.author);
      setDescription(res.data.description);
    } catch (err) {
      console.error('Error loading blog', err);
    } 
      setLoading(false);
    
  };

  fetch();
}, [open, id]);


  async function fetchBlog() {
    setLoading(true);
    try {
      const res = await getBlogById(id!);
      setBlog(res.data);
      setTitle(res.data.title);
      setAuthor(res.data.author);
      setDescription(res.data.description);
    } catch (err) {
      console.error("Error loading blog", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;
    setSaving(true);
    try {
      await updateBlog(id, { title, author, description });
      await fetchBlog();
      setIsEditing(false);
      onUpdated();
    } catch (err) {
      console.error("Error updating blog", err);
      alert("Failed to update blog.");
    } 
      setSaving(false);
    
  }

  async function handleDelete() {
    if (!id) return;
    const confirmDelete = confirm("Are you sure you want to delete this blog?");
    if (!confirmDelete) return;
    try {
      await deleteBlog(id);
      onClose();
      onUpdated();
    } catch (err) {
      console.error("Error deleting blog", err);
      alert("Failed to delete blog.");
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {loading ? (
          <Loading />
        ) : blog ? (
          <div>
            {!isEditing ? (
              <>
                <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
                <div className="text-sm text-gray-500 mb-4">
                  By {blog.author} • {formatDate(blog.createdAt)}
                </div>
                <p className="text-gray-700 mb-4 whitespace-pre-wrap">
                  {blog.description}
                </p>

                <div className="flex justify-between mt-6">
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 rounded-md bg-red-600 text-white">
                    Delete
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 rounded-md bg-blue-600 text-white">
                      Edit
                    </button>
                    <button
                      onClick={onClose}
                      className="px-4 py-2 rounded-md border">
                      Close
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <form onSubmit={handleUpdate}>
                <h2 className="text-xl font-semibold mb-4">Edit Blog</h2>

                <label className="block mb-2 text-sm">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 mb-3"
                  required
                />

                <label className="block mb-2 text-sm">Author</label>
                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 mb-3"
                  required
                />

                <label className="block mb-2 text-sm">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  className="w-full border rounded-md px-3 py-2 mb-3"
                  required
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-md border"
                    disabled={saving}>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-md bg-blue-600 text-white"
                    disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="text-center">Unable to load blog details.</div>
        )}
      </div>
    </div>
  );
}
