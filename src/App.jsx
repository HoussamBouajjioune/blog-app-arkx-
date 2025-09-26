// src/App.jsx
import React, { useState } from "react";
import Header from "./components/Layout/Header";
import MainContent from "./components/Layout/MainContent";
import Footer from "./components/Layout/Footer";
import LoginForm from "./components/auth/LoginForm";
import SignupForm from "./components/auth/SignupForm";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NewPostForm from "./pages/NewPostForm";
import { useTheme } from "./context/ThemeContext"; // <-- use theme


function App() {
  // Props data
  const blogTitle = "Tech Blog";
  const navLinks = [
    { label: "Home", url: "/" },
    // Show 'New Post' only if user is logged in
    { label: "New Post", url: "/new-post" },
    // Authentication links are handled separately in Header
    // { label: "Login", url: "/login" },
    // { label: "Sign Up", url: "/signup" },
  ];

  const [posts, setPosts] = useState([
    {
      title: "Getting Started with React",
      description: "Learn the basics of React.js in this beginner-friendly guide.",
    },
    {
      title: "Understanding Props and State",
      description: "Props and state are the heart of React. Let’s explore them.",
    },
    {
      title: "Mastering Conditional Rendering",
      description: "Control the UI flow with if/else, ternaries, and logical operators.",
    },
    {
      title: "React Hooks Overview",
      description: "Explore useState, useEffect, and other essential React hooks.",
    },
    {
      title: "Reusable Components in React",
      description: "Write clean, maintainable code by building reusable UI components.",
    },
    {
      title: "Styling React Apps",
      description: "Compare CSS Modules, Tailwind CSS, and styled-components for styling.",
    },
    {
      title: "React Router Basics",
      description: "Add multiple pages to your app with React Router step by step.",
    },
    {
      title: "Fetching Data in React",
      description: "Learn how to use fetch and Axios to get data from APIs.",
    },
    {
      title: "React Context API",
      description: "Simplify state management and avoid prop drilling with Context API.",
    },
    {
      title: "Testing React Components",
      description: "Get started with Jest and React Testing Library for robust testing.",
    },
  ]);

  const isLoggedIn = true; // try toggling this between true/false
  const headerColor = "#f0f8ff"; // try changing color


  // auth state
  const [user, setUser] = useState({ name: "houssam" }); // null = not logged in
  // const [user, setUser] = useState(null); // null = not logged in

  const [showLogin, setShowLogin] = useState(true); // toggle login/signup

  const handleLogout = () => setUser(null);


  const addPost = (newPost) => setPosts([newPost, ...posts]);



  const { theme } = useTheme(); // get theme from context



  return (
    // <div className="min-h-screen flex flex-col">
    <>

      {/* {!user ? (
        showLogin ? (
          <LoginForm
            setUser={setUser}
            toggleForm={() => setShowLogin(false)}
          />
        ) : (
          <SignupForm
            setUser={setUser}
            toggleForm={() => setShowLogin(true)}
          />
        )
      ) : (
        <>
          <Header
            title={blogTitle}
            links={navLinks}
            isLoggedIn={isLoggedIn}
            bgColor={headerColor}
          />
          <MainContent posts={posts} setPosts={setPosts} />
          <Footer />
        </>
      )} */}

      {user && (
        <Header
          title={blogTitle}
          links={navLinks}
          isLoggedIn={!!user}
          bgColor="#f0f8ff"
          onLogout={handleLogout}
        />
      )}
      <div style={{ backgroundColor: theme.backgroundColor, color: theme.color, minHeight: "100vh" }}>

        <Routes>
          <Route path="/" element={<Home posts={posts} />} />
          <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/signup" element={!user ? <Signup setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/new-post" element={user ? <NewPostForm addPost={addPost} /> : <Navigate to="/login" />} />
          {/* Optional: handle unknown routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div >

      {user && <Footer />}

    </>


  );
}

export default App;


