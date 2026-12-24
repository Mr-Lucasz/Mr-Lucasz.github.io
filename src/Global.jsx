import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import "./Global.css"

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter basename={`${import.meta.env.BASE_URL}lucas`}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
