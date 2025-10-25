import React, { useState, useEffect } from "react";
import Navbar from "../components/NavBar";
import BlogPreviewModal from "../components/BlogPreviewModal";

const MyBlogs = () => {
  const [myBlogs, setMyBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem("userBlogs")) || [];
    setMyBlogs(storedBlogs);
  }, []);

  const handlePreview = (blog) => {
    setSelectedBlog(blog);
    setIsPreviewOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 mt-12">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">📝 My Blogs</h1>

        {myBlogs.length === 0 ? (
          <p className="text-gray-500 text-center mt-20 text-lg">
            You haven’t written any blogs yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myBlogs.map((blog, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-5"
              >
                <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                  {blog.content}
                </p>

                {blog.tags && blog.tags.length > 0 && (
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
                )}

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

      {/* Blog Preview Modal */}
      <BlogPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        blog={selectedBlog}
      />
    </div>
  );
};

export default MyBlogs;
