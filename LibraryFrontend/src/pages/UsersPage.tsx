import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import User from "../Components/Users";
import "../style/UsersPage.css";

import { Borrower } from "../types/library";
// API response shape
interface ApiResponse {
  books: any[];
  user: Borrower[];
}

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<Borrower[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get<ApiResponse>("http://localhost:4000/", {
          withCredentials: true,
        });

        // Your backend returns: { books, user }
        setUsers(res.data.user);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="users-page">
      <div className="users-header">
        <h1>Users List</h1>
        <Link to="/adduser">
          <button className="add-user-btn">ADD USER</button>
        </Link>
      </div>

      <div className="users-grid">
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          users.map((u) => (
            <User
              key={u._id}
              name={u.name}
              email={u.email}
              userId={u._id}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default UsersPage;
