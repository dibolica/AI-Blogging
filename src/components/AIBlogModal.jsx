import React, { useState } from "react";

const AIBlogModal = ({ isOpen, onClose }) => {
  const [topic, setTopic] = useState("");
  const [generatedBlog, setGeneratedBlog] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);

    // Simulated AI generation (replace with real API later)
    setTimeout(() => {
      const fakeBlog = {
        title: `AI-Generated Blog on: ${topic}`,
        content: `Artificial Intelligence is transforming ${topic.toLowerCase()} with automation, creativity, and smarter workflows. This blog explores how AI is shaping the future of ${topic.toLowerCase()}.`,
        tags: ["AI", topic],
        createdAt: new Date().toLocaleString(),
      };

      setGeneratedBlog(fakeBlog);
      setLoading(false);
    }, 2000);
  };

  const handleSaveAIBlog = () => {
    const existingBlogs = JSON.parse(localStorage.getItem("userBlogs")) || [];
    existingBlogs.push(generatedBlog);
    localStorage.setItem("userBlogs", JSON.stringify(existingBlogs));

    setGeneratedBlog(null);
    setTopic("");
    onClose();

    alert("✅ AI-generated blog saved successfully!");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-11/12 max-w-lg p-6 rounded-2xl shadow-lg animate-fadeIn relative">
        <h2 className="text-2xl font-bold mb-4">🤖 Create Blog with AI</h2>

        {!generatedBlog ? (
          <form onSubmit={handleGenerate} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter a blog topic..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-60"
            >
              {loading ? "Generating..." : "Generate Blog"}
            </button>
          </form>
        ) : (
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2">{generatedBlog.title}</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              {generatedBlog.content}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setGeneratedBlog(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
              >
                Regenerate
              </button>
              <button
                onClick={handleSaveAIBlog}
                className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                Save Blog
              </button>
            </div>
          </div>
        )}

        {/* Close Button (Top Right) */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl font-bold"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default AIBlogModal;
