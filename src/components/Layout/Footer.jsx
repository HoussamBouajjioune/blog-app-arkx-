// src/components/Layout/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="p-4 bg-gray-800 w-full h-20 flex justify-center items-center text-white text-center">
      <p>&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
    </footer>
  );
}
