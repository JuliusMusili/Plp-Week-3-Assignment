
import { useEffect, useState } from "react";
import Card from "src/components/Card";
import Button from "../components/Button";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const POSTS_PER_PAGE = 6;

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // Handle search filtering
  useEffect(() => {
    const results = posts.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(results);
    setPage(1);
  }, [search, posts]);

  // Pagination logic
  const start = (page - 1) * POSTS_PER_PAGE;
  const paginated = filtered.slice(start, start + POSTS_PER_PAGE);
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);

  return (
    <div className="max-w-5xl mx-auto">
      <Card title="Public API Data (Posts)">
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow border rounded-lg px-3 py-2"
          />
        </div>

        {loading && <p className="text-center">Loading posts...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginated.map((post) => (
                <Card key={post.id} title={post.title}>
                  <p>{post.body}</p>
                </Card>
              ))}
            </div>

            {filtered.length > POSTS_PER_PAGE && (
              <div className="flex justify-center gap-2 mt-6">
                <Button
                  variant="secondary"
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="px-3 py-2">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="secondary"
                  onClick={() =>
                    setPage((p) => Math.min(p + 1, totalPages))
                  }
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
