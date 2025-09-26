// src/components/Layout/Header.jsx
import React from "react";
import { useTheme } from "../../context/ThemeContext";

export default function Header({ title, links, isLoggedIn, bgColor }) {
  const { toggleTheme } = useTheme();

  return (
    <header style={{ backgroundColor: bgColor }} className=" w-full h-18 flex justify-around items-center">
      {/* Blog Title */}
      <h1 className="text-xl font-bold mr-90!" >{title}</h1>

      {/* Navigation Links */}
      <nav>
        <ul className="flex gap-4 mr-96!">
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.url} className="text-blue-600 hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Conditional Rendering for Login Button */}
      <button className="px-4 py-2 bg-blue-500 text-white rounded">
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <button
        onClick={toggleTheme}
        className="ml-4 px-3 py-1 rounded! bg-gray-300! hover:bg-gray-400!"
      >
        Toggle Theme
      </button>
    </header>
  );
}
