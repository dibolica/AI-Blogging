import React, { useState } from "react";

const BlogModal = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  if (!isOpen) return null;

  const handleSaveBlog = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in both title and content.");
      return;
    }

    const newBlog = {
      title,
      content,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      createdAt: new Date().toLocaleString(),
    };

    // Retrieve existing blogs or create empty array
    const existingBlogs = JSON.parse(localStorage.getItem("userBlogs")) || [];

    // Add new blog
    existingBlogs.push(newBlog);

    // Save back to localStorage
    localStorage.setItem("userBlogs", JSON.stringify(existingBlogs));

    // Reset form + close modal
    setTitle("");
    setContent("");
    setTags("");
    onClose();

    alert("✅ Blog saved successfully!");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-11/12 max-w-lg p-6 rounded-2xl shadow-lg animate-fadeIn">
        <h2 className="text-2xl font-bold mb-4">✍️ Create a New Blog</h2>

        <form className="flex flex-col gap-4" onSubmit={handleSaveBlog}>
          <input
            type="text"
            placeholder="Enter blog title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-gray-800"
          />

          <textarea
            placeholder="Write your blog content..."
            rows="6"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 resize-none focus:outline-none focus:ring-2 focus:ring-gray-800"
          />

          <input
            type="text"
            placeholder="Add tags (comma separated)..."
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-gray-800"
          />

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Save Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogModal;
