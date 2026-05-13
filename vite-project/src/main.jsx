import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
// import App from "./App.jsx";
import store from "./store";
// import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <div className="app-container">
          <App />
        </div>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);