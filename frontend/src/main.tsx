import App from "../src/pages/App";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import * as ReactDOM from "react-dom/client";
import * as React from "react";
import './styles.css';

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
