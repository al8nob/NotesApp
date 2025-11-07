import React from "react";
import ReactDOM from "react-dom/client"
import { PrimeReactProvider } from 'primereact/api';
import App from "./App";
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import "primeflex/primeflex.css"
import 'primeicons/primeicons.css';
import "./index.css";


import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import { ToastContainer } from "react-toastify";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
  <>
    <PrimeReactProvider value={{ ripple: true }}>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/:subPage" element={<App />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </PrimeReactProvider>
    <ToastContainer limit={4} />
  </>
  // </React.StrictMode>
);

