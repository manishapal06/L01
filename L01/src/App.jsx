import React, { useReducer } from "react";

const themeReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };
    default:
      return state;
  }
};

const initialState = { theme: "light" };

function App() {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  const appStyles = {
    backgroundColor: state.theme === "light" ? "#ffffff" : "#1e1e1e",
    color: state.theme === "light" ? "#000000" : "#ffffff",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyles}>
      <h1>{state.theme.toUpperCase()} MODE</h1>
      <button
        onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "5px",
          border: "none",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}
export default App;