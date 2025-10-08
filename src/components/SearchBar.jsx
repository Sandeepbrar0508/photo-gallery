import React from 'react';
import { FiSearch, FiUser, FiChevronDown } from "react-icons/fi";

export default function SearchBar({ users, onChange }) {
  return (
    <div className="relative w-full sm:w-60">
      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      <select
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full appearance-none pl-12 pr-10 py-2 rounded-full border border-gray-200 focus:border-purple-500 focus:ring-1 focus:ring-purple-300 shadow-sm transition-all duration-300 outline-none bg-white text-gray-800"
      >
        <option value="">All users</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>{u.name}</option>
        ))}
      </select>
      {/* Custom arrow icon */}
      <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
    </div>
  )
}
