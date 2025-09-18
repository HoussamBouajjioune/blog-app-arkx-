// import React from "react";

// export default function Header() {
//   return (
//     <header className="w-full h-18 bg-[#041324] border-b border-[#132337] flex ">
//       {/* Left: Logo */}
//       <div className="flex items-center gap-2 !mx-2 ">
//         <svg width="36" height="36" fill="none" viewBox="0 0 32 32">
//           <rect x="2" y="2" width="28" height="28" rx="6" stroke="#fff" strokeWidth="2" />
//           <path d="M9 23l7-14 7 14" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
//         </svg>
//         <span className="text-white font-semibold text-lg">BlogApp</span>
//       </div>

//       {/* Right: User/Profile */}
//       <div className="flex items-center gap-4 min-w-[120px] justify-end">
//         {/* Add your user/profile icons here */}
//       </div>
//     </header>
//   );
// }

import React from "react";

function Header() {
  return (
    <header className="header">
      <h1>My Blog</h1>
      <nav>
        <ul>
          <li>Home</li>
          <li>Posts</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
