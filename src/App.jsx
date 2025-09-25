// src/App.jsx
import React, { useState } from "react";
import Header from "./components/Layout/Header";
import MainContent from "./components/Layout/MainContent";
import Footer from "./components/Layout/Footer";

function App() {
  // Props data
  const blogTitle = "Ibrahim's Tech Blog";
  const navLinks = [
    { label: "Home", url: "/" },
    { label: "About", url: "/about" },
    { label: "Contact", url: "/contact" },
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

  const blogPosts = [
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
    }
  ];

  const isLoggedIn = true; // try toggling this between true/false
  const headerColor = "#f0f8ff"; // try changing color

  return (
    // <div className="min-h-screen flex flex-col">
    <>
      <Header
        title={blogTitle}
        links={navLinks}
        isLoggedIn={isLoggedIn}
        bgColor={headerColor}
      />
      {/* <MainContent
        posts={blogPosts}
      /> */}
      <MainContent posts={posts} setPosts={setPosts} />
      <Footer />
    </>


    // </div>
  );
}

export default App;
