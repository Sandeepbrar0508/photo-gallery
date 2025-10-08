import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination({ page, setPage, total, limit }) {
  const pages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      {/* Prev Button */}
      <button
        className={`flex items-center gap-1 px-3 py-2 rounded-full shadow-sm transition 
          ${
            page <= 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        disabled={page <= 1}
        onClick={() => setPage(page - 1)}
      >
        <FiChevronLeft />
        Prev
      </button>

      {/* Page Info */}
      <div className="px-4 py-2 text-sm font-medium bg-gray-100 rounded-full shadow-inner">
        Page <span className="font-semibold">{page}</span> of {pages}
      </div>

      {/* Next Button */}
      <button
        className={`flex items-center gap-1 px-3 py-2 rounded-full shadow-sm transition 
          ${
            page >= pages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        disabled={page >= pages}
        onClick={() => setPage(page + 1)}
      >
        Next
        <FiChevronRight />
      </button>
    </div>
  );
}
