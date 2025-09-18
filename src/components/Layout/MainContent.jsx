import React from "react";

export default function MainContent({ posts }) {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-semibold mb-8! mt-5! text-center ">Latest Posts</h1>

      {/* Conditional Rendering */}
      {posts.length === 0 ? (
        <p className="text-gray-500 text-lg text-center">No posts available.</p>
      ) : (
        <ul className="w-full max-w-4xl flex flex-col items-center gap-6 ">
          {posts.map((post, index) => (
            <li
              key={index}
              className="w-full bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition duration-300 text-center"
            >
              {/* Title */}
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>

              {/* Description */}
              <p className="text-gray-600">{post.description}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
