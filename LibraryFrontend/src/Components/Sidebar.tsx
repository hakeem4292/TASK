import React from "react";
import "../style/Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <div className="staff-section">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="profile"
        />
        <p className="staff-name">Staff Name</p>
        <p className="details-link">Details</p>
      </div>

      <ul className="menu">
        <li><Link to="/">BOOKS</Link></li>
        <li><Link to="/users">Users</Link></li>
        <li><Link to="/issued-books">Issued Books</Link></li>
        <li><Link to="/overdue-records">Overdue Records</Link></li>

        <li><Link to="/issue-book">Issue Book</Link></li>
        <li><Link to="/return-book">Return Book</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
