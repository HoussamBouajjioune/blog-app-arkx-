// src/App.jsx
import React from "react";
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

  const blogPosts = [
    { title: "Getting Started with React", description: "Learn the basics of React.js in this beginner-friendly guide." },
    { title: "Understanding Props and State", description: "Props and state are the heart of React. Let’s explore them." },
    { title: "Getting Started with React", description: "Learn the basics of React.js in this beginner-friendly guide." },
    { title: "Understanding Props and State", description: "Props and state are the heart of React. Let’s explore them." },
    { title: "Getting Started with React", description: "Learn the basics of React.js in this beginner-friendly guide." },
    { title: "Understanding Props and State", description: "Props and state are the heart of React. Let’s explore them." },
    { title: "Getting Started with React", description: "Learn the basics of React.js in this beginner-friendly guide." },
    { title: "Understanding Props and State", description: "Props and state are the heart of React. Let’s explore them." },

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
      <MainContent
        posts={blogPosts}
      />
      <Footer />
    </>


    // </div>
  );
}

export default App;
