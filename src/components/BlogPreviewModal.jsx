import React from "react";

const BlogPreviewModal = ({ isOpen, onClose, blog }) => {
  if (!isOpen || !blog) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-11/12 max-w-2xl max-h-[85vh] overflow-y-auto p-6 rounded-2xl shadow-xl relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl font-bold text-gray-500 hover:text-black"
        >
          ×
        </button>

        {/* Blog Title */}
        <h2 className="text-3xl font-bold mb-3">{blog.title}</h2>

        {/* Meta Info */}
        <p className="text-gray-500 text-sm mb-4">
          Published on {blog.createdAt || "N/A"}
        </p>

        {/* Blog Content */}
        <p className="text-gray-800 leading-relaxed whitespace-pre-line">
          {blog.content}
        </p>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {blog.tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPreviewModal;
