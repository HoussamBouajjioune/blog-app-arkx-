import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPostForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description) return alert("Please fill in all fields");
    addPost({ title, description, id: Date.now() });
    navigate("/"); // redirect to home
  };

  return (
    // <main className="flex flex-col items-center justify-center min-h-screen p-6 mt-6!">
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg w-full items-center justify-center">
        <h2 className="text-2xl font-bold mb-4 text-center">Create New Post</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <textarea
            placeholder="Post Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Add Post
          </button>
        </form>
      </div>
    </div>
    // </main>
  );
}

export default NewPostForm;
