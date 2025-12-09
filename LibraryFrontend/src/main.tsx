import React from 'react'
import ReactDOM from 'react-dom/client'
import './style/index.css'
import App from './App.js'
import axios from "axios";   // ✅ IMPORT AXIOS FIRST

// 🔥 Always send cookies (sessions)
axios.defaults.withCredentials = true;

// 🔥 Axios interceptor for 401 redirect
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = "http://localhost:5173/login";
    }
    return Promise.reject(error);
  }
);

const rootElement = document.getElementById('root')

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
} else {
  console.error('Failed to find the root element')
}
