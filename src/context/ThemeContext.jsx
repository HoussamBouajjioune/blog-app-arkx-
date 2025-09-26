// src/context/ThemeContext.jsx
import React, { createContext, useReducer, useContext } from "react";

// Theme objects
const lightTheme = {
  backgroundColor: "white",
  color: "black",
};

const darkTheme = {
  backgroundColor: "black",
  color: "white",
};

// Reducer
function themeReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return state === lightTheme ? darkTheme : lightTheme;
    default:
      return state;
  }
}

// Context
const ThemeContext = createContext();

// Provider
export function ThemeProvider({ children }) {
  const [theme, dispatch] = useReducer(themeReducer, lightTheme);

  const toggleTheme = () => dispatch({ type: "TOGGLE_THEME" });

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for easy usage
export function useTheme() {
  return useContext(ThemeContext);
}
