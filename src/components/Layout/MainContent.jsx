// import React from "react";

// export default function MainContent({ posts }) {
//   return (
//     <main className="flex flex-col items-center justify-center min-h-screen p-6">
//       {/* Page Title */}
//       <h1 className="text-3xl font-semibold mb-8! mt-5! text-center ">Latest Posts</h1>

//       {/* Conditional Rendering */}
//       {posts.length === 0 ? (
//         <p className="text-gray-500 text-lg text-center">No posts available.</p>
//       ) : (
//         <ul className="w-full max-w-4xl flex flex-col items-center gap-6 ">
//           {posts.map((post, index) => (
//             <li
//               key={index}
//               className="w-full bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition duration-300 text-center"
//             >
//               {/* Title */}
//               <h3 className="text-xl font-bold mb-2">{post.title}</h3>

//               {/* Description */}
//               <p className="text-gray-600">{post.description}</p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </main>
//   );
// }

// src/components/Layout/MainContent.jsx
import { useState } from "react";

export default function MainContent({ posts, setPosts }) {
  const [newPost, setNewPost] = useState({ title: "", description: "" });
  const [editingPost, setEditingPost] = useState(null);

  // Add post
  const handleAdd = () => {
    if (!newPost.title || !newPost.description) return;
    setPosts([...posts, { id: Date.now(), ...newPost }]);
    setNewPost({ title: "", description: "" });
  };

  // Delete post
  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  // Save edit
  const handleSave = () => {
    setPosts(
      posts.map((post) =>
        post.id === editingPost.id ? editingPost : post
      )
    );
    setEditingPost(null);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 mt-6!">
      {/* Page Title */}
      {/* <h1 className="text-3xl font-semibold mb-8 mt-5 text-center">
        Latest Posts
      </h1> */}

      {/* Add Post Form */}
      <div className="w-full max-w-4xl mb-8 bg-white rounded-2xl border-2! border-gray-400! p-8">
        <h2 className="text-xl font-bold text-center mb-4">Add a New Post</h2>
        <div className="flex flex-col gap-3 mb-4">
          <input
            type="text"
            placeholder="Title"
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
            className="border border-gray-300 rounded-lg p-3"
          />
          <textarea
            placeholder="Description"
            value={newPost.description}
            onChange={(e) =>
              setNewPost({ ...newPost, description: e.target.value })
            }
            className="border border-gray-300 rounded-lg p-3"
            rows={4}
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600! transition mb-4!"
          >
            Add Post
          </button>
        </div>
      </div>


      {/* Conditional Rendering */}
      {posts.length === 0 ? (
        <p className="text-gray-500 text-lg text-center">No posts available.</p>
      ) : (
        <ul className="w-full max-w-4xl flex flex-col items-center gap-6 mt-7!">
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
                      setEditingPost({
                        ...editingPost,
                        title: e.target.value,
                      })
                    }
                    className="border rounded-lg p-2"
                  />
                  <textarea
                    value={editingPost.description}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        description: e.target.value,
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
                  {/* Description */}
                  <p className="text-gray-600 mb-4">{post.description}</p>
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
