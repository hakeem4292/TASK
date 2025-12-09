import React from 'react'
import Navbar from "./Navbar";
import Sidebar from "./Sidebar"
import { Outlet } from "react-router-dom";
import '../style/Layout.css'

function Layout() {
  return (
    <div className="layout-container">
      <Navbar />
      <div className="layout-body">
        <Sidebar />

        <div className="layout-content">
          <Outlet />  
        </div>

      </div>    
    </div>
  );
}

export default Layout;
