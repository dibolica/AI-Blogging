import React, { useState, useEffect } from "react";
import Navbar from "../components/NavBar";
import BlogPreviewModal from "../components/BlogPreviewModal";

const Home = () => {
  const [globalBlogs, setGlobalBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Simulate fetching global blogs
  useEffect(() => {
    setTimeout(() => {
      setGlobalBlogs([
        {
          id: 1,
          title: "The Future of AI in 2025",
          content:
            "Artificial Intelligence continues to reshape industries — from education to healthcare. In 2025, expect a surge in AI-driven creativity and automation across the world. This article explores the trends that are defining this new digital age and what lies ahead for developers and creators alike.",
          author: "Tech Journal",
          tags: ["AI", "Innovation", "Future"],
          createdAt: "Jan 12, 2025",
        },
        {
          id: 2,
          title: "10 Tips to Master Remote Work",
          content:
            "Working from home has become a lifestyle. Here are 10 proven strategies to stay productive, mentally strong, and maintain a healthy work-life balance while enjoying the flexibility remote work provides.",
          author: "WorkZen",
          tags: ["Productivity", "Lifestyle"],
          createdAt: "Feb 5, 2025",
        },
        {
          id: 3,
          title: "Blockchain Beyond Crypto",
          content:
            "Blockchain technology is no longer limited to finance — it’s transforming logistics, supply chains, and even education. Learn how distributed systems are shaping the next internet revolution.",
          author: "Crypto Weekly",
          tags: ["Blockchain", "Technology"],
          createdAt: "Mar 28, 2025",
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // Handle "Read More"
  const handlePreview = (blog) => {
    setSelectedBlog(blog);
    setIsPreviewOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 mt-12">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">
          🌍 Popular Blogs
        </h1>

        {loading ? (
          <p className="text-gray-500 text-center mt-10">Loading blogs...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {globalBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-5"
              >
                <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                  {blog.content}
                </p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {blog.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-500 text-xs mb-3">By {blog.author}</p>
                <button
                  onClick={() => handlePreview(blog)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Read More →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Reused BlogPreviewModal (same as My Blogs) */}
      <BlogPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        blog={selectedBlog}
      />
    </div>
  );
};

export default Home;
