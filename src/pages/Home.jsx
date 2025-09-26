// import { useState } from "react";

// export default function MainContent({ posts, setPosts }) {
//   const [newPost, setNewPost] = useState({ title: "", description: "" });
//   const [editingPost, setEditingPost] = useState(null);

//   // Add post
//   const handleAdd = () => {
//     if (!newPost.title || !newPost.description) return;
//     setPosts([...posts, { id: Date.now(), ...newPost }]);
//     setNewPost({ title: "", description: "" });
//   };

//   // Delete post
//   const handleDelete = (id) => {
//     setPosts(posts.filter((post) => post.id !== id));
//   };

//   // Save edit
//   const handleSave = () => {
//     setPosts(
//       posts.map((post) =>
//         post.id === editingPost.id ? editingPost : post
//       )
//     );
//     setEditingPost(null);
//   };



//   return (
//     <main className="flex flex-col items-center justify-center min-h-screen p-6 mt-6!">
//       {/* Page Title */}
//       <h1 className="text-3xl! font-semibold mb-8 mt-5 text-center">
//         Latest Posts
//       </h1>
//       {/* Conditional Rendering */}
//       {posts.length === 0 ? (
//         <p className="text-gray-500 text-lg text-center">No posts available.</p>
//       ) : (
//         <ul className="w-full max-w-4xl flex flex-col items-center gap-6 mt-7!">
//           {posts.map((post) => (
//             <li
//               key={post.id}
//               className="w-full bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition duration-300 text-center"
//             >
//               {editingPost && editingPost.id === post.id ? (
//                 <div className="flex flex-col gap-3">
//                   <input
//                     type="text"
//                     value={editingPost.title}
//                     onChange={(e) =>
//                       setEditingPost({
//                         ...editingPost,
//                         title: e.target.value,
//                       })
//                     }
//                     className="border rounded-lg p-2"
//                   />
//                   <textarea
//                     value={editingPost.description}
//                     onChange={(e) =>
//                       setEditingPost({
//                         ...editingPost,
//                         description: e.target.value,
//                       })
//                     }
//                     className="border rounded-lg p-2"
//                   />
//                   <div className="flex justify-center gap-3 mt-2">
//                     <button
//                       onClick={handleSave}
//                       className="bg-green-500 text-white py-1 px-4 rounded-lg hover:bg-green-600 transition"
//                     >
//                       Save
//                     </button>
//                     <button
//                       onClick={() => setEditingPost(null)}
//                       className="bg-gray-400 text-white py-1 px-4 rounded-lg hover:bg-gray-500 transition"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   {/* Title */}
//                   <h3 className="text-xl font-bold mb-2">{post.title}</h3>
//                   {/* Description */}
//                   <p className="text-gray-600 mb-4">{post.description}</p>
//                   {/* Actions */}
//                   <div className="flex justify-center gap-3">
//                     <button
//                       onClick={() => setEditingPost(post)}
//                       className="bg-yellow-500 text-white py-1 px-4 rounded-lg hover:bg-yellow-600 transition"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(post.id)}
//                       className="bg-red-500 text-white py-1 px-4 rounded-lg hover:bg-red-600 transition"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </>
//               )}
//             </li>
//           ))}
//         </ul>
//       )}
//     </main>
//   );
// }
// src/pages/Home.jsx
import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:8000/posts"; // update with your local backend port

function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingPost, setEditingPost] = useState(null);

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
      const fetchedPosts = await response.json();
      setPosts(fetchedPosts);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Save edits
  const handleSave = async () => {
    try {
      const response = await fetch(`${API_URL}/${editingPost.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPost),
      });
      if (!response.ok) throw new Error("Failed to update post");
      const updated = await response.json();

      setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));
      setEditingPost(null);
    } catch (err) {
      alert(err.message);
    }
  };

  // Delete post
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete post");

      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 mt-6">
      {/* Page Title */}
      <h1 className="text-3xl! font-semibold mb-8! mt-5! text-center">
        Latest Posts
      </h1>

      {/* Conditional Rendering */}
      {isLoading ? (
        <p className="text-gray-500 text-lg">Loading posts...</p>
      ) : error ? (
        <p className="text-red-500 text-lg">Error: {error}</p>
      ) : posts.length === 0 ? (
        <p className="text-gray-500 text-lg text-center">No posts available.</p>
      ) : (
        <ul className="w-full max-w-4xl flex flex-col items-center gap-6 mt-7">
          {posts.map((post) => (
            <li
              key={post.id}
              className="w-full bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition duration-300 text-center"
            >
              {editingPost && editingPost.id === post.id ? (
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    value={editingPost.title}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, title: e.target.value })
                    }
                    className="border rounded-lg p-2"
                  />
                  <textarea
                    value={editingPost.body}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        body: e.target.value,
                      })
                    }
                    className="border rounded-lg p-2"
                  />
                  <div className="flex justify-center gap-3 mt-2">
                    <button
                      onClick={handleSave}
                      className="bg-green-500 text-white py-1 px-4 rounded-lg hover:bg-green-600 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingPost(null)}
                      className="bg-gray-400 text-white py-1 px-4 rounded-lg hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Title */}
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  {/* Body */}
                  <p className="text-gray-600 mb-4">{post.body}</p>
                  {/* Actions */}
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => setEditingPost(post)}
                      className="bg-yellow-500 text-white py-1 px-4 rounded-lg hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="bg-red-500 text-white py-1 px-4 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default Home;
