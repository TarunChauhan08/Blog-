import { useEffect, useState } from "react";
import Header from "../components/Header";
import PostModal from "../components/PostModal";
import DetailsModal from "../components/Details";
import BlogCard from "../components/BlogCard";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";
import { getAllBlog } from "../api/blogApi";
import type { Blog } from "../types/blog";

const PAGE_SIZE = 9;

export default function BlogManagementPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    setLoading(true);
    try {
      const res = await getAllBlog();
      setBlogs(res.data);
    } catch (err) {
      console.error("Error fetching blogs", err);
    }
    setLoading(false);
  }

  const filtered = blogs.filter((b) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    setPage(0);
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <Header
        search={search}
        setSearch={setSearch}
        onOpenPost={() => setIsPostOpen(true)}
      />

      {loading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-col-4 gap-4">
          {pageItems.length ? (
            pageItems.map((b) => (
              <BlogCard
                key={b._id}
                blog={b}
                onOpen={(id) => {
                  setActiveId(id);
                  setIsDetailsOpen(true);
                }}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500 py-10">
              No blogs found.
            </div>
          )}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage((p) => Math.max(0, p - 1))}
        onNext={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
      />

      <PostModal
        open={isPostOpen}
        onClose={() => setIsPostOpen(false)}
        onCreated={fetchBlogs}
      />
      <DetailsModal
        id={activeId}
        open={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setActiveId(null);
        }}
        onUpdated={fetchBlogs}
      />
    </div>
  );
}
