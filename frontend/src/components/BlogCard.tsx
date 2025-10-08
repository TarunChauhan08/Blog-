
import type { Blog } from '../types/blog';
import { formatDate } from '../utils/date';

interface Props { blog: Blog; onOpen: (id: string) => void; }

export default function BlogCard({ blog, onOpen }: Props){
  return (
    <div
      onClick={() => onOpen(blog._id)}
      className="cursor-pointer border rounded-2xl p-4 hover:shadow-lg transition bg-white"
      role="button"
    >
      <h3 className="font-semibold text-lg truncate">{blog.title}</h3>
      <p className="text-sm text-gray-500">By {blog.author}</p>
      <p className="text-xs text-gray-400 mt-2">{formatDate(blog.createdAt)}</p>
    </div>
  );
}
