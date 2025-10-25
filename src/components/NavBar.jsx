import React, { useState } from "react";
import { FiSearch, FiUser, FiPlus } from "react-icons/fi";
import BlogModal from "./BlogModal";
import AIBlogModal from "./AIBlogModal";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [openProfileMenu, setOpenProfileMenu] = useState(false);

  const handleCreateBlog = () => {
    setOpenDropdown(false);
    setShowBlogModal(true);
  };

  const handleCreateWithAI = () => {
    setOpenDropdown(false);
    setShowAIModal(true);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white sticky top-0 z-30">
        {/* Left - Logo */}
        <div className="text-2xl font-bold text-gray-900">
          AI Blogging <span className="font-extrabold">Core</span>
        </div>

        {/* Right - Search + Profile */}
        <div className="flex items-center gap-4 relative">
          {/* Search Bar */}
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg">
            <FiSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search blogs..."
              className="bg-transparent outline-none text-sm w-40 md:w-56"
            />
          </div>

          {/* Profile Icon + Dropdown */}
          <div className="relative">
            <FiUser
              className="text-gray-700 text-xl cursor-pointer hover:text-black transition"
              onClick={() => setOpenProfileMenu(!openProfileMenu)}
            />
            {openProfileMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200">
                <a
                  href="/my-blogs"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  📝 My Blogs
                </a>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => alert("Logout functionality coming soon")}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* FLOATING ACTION BUTTON */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          onClick={() => setOpenDropdown(!openDropdown)}
          className="bg-black text-white rounded-full p-4 shadow-lg hover:bg-gray-800 transition transform hover:scale-105"
        >
          <FiPlus size={24} />
        </button>

        {/* FAB Dropdown */}
        {openDropdown && (
          <div className="absolute bottom-16 right-0 w-56 bg-white shadow-xl rounded-xl border border-gray-200 overflow-hidden animate-fadeIn">
            <button
              onClick={handleCreateBlog}
              className="w-full text-left px-4 py-3 text-sm hover:bg-gray-100"
            >
              ✍️ Create Blog
            </button>
            <button
              onClick={handleCreateWithAI}
              className="w-full text-left px-4 py-3 text-sm hover:bg-gray-100"
            >
              🤖 Create with AI
            </button>
          </div>
        )}
      </div>

      {/* MODALS */}
      <BlogModal
        isOpen={showBlogModal}
        onClose={() => setShowBlogModal(false)}
      />
      <AIBlogModal isOpen={showAIModal} onClose={() => setShowAIModal(false)} />
    </>
  );
};

export default Navbar;
