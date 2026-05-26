import React from "react";
import ReactDOM from "react-dom/client";
// MAIN PARENT COMPONENT
import App from "./App";
import "./styles.css";
// REACT STARTS FROM HERE
// React injects App component into root div
ReactDOM.createRoot(
  document.getElementById("root")!
).render(

  // STRICT MODE HELPS FIND ISSUES DURING DEVELOPMENT
  <React.StrictMode>
    {/* ROOT COMPONENT */}
    <App />
  </React.StrictMode>
);
