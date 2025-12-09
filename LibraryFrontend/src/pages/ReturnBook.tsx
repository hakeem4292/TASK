import React, { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { Lending } from "../types/library";
import "../style/IssueReturn.css";

const ReturnBook: React.FC = () => {
  const [lendings, setLendings] = useState<Lending[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [returning, setReturning] = useState<string>(""); 
  useEffect(() => {
    fetchActiveLendings();
  }, []);

  const fetchActiveLendings = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get<Lending[]>(
        "http://localhost:4000/lend/active",
        { withCredentials: true }
      );
      setLendings(response.data);
    } catch (err: any) {
      console.error("Error fetching active lendings:", err);
      setError("Failed to load active lendings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (lendingId: string) => {
    if (!lendingId) return;
    
    try {
      setReturning(lendingId);
      const response = await axios.post(
        "http://localhost:4000/return", 
        { lendingId },
        { withCredentials: true }
      );

      if (response.status === 200) {
        alert(response.data.message || "Book returned successfully!");
        
        setLendings((prev) => prev.filter((l) => l._id !== lendingId));
      }
    } catch (err: any) {
      const axiosError = err as AxiosError;
      if (axiosError.response?.status === 404) {
        alert("Lending record not found");
      } else if (axiosError.response?.status === 400) {
        alert("Book already returned");
      } else {
        alert("Failed to return book. Please try again.");
      }
      console.error("Error returning book:", err);
    } finally {
      setReturning("");
    }
  };

  const getDueStatus = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { status: "overdue", days: Math.abs(diffDays) };
    } else if (diffDays === 0) {
      return { status: "due-today", days: 0 };
    } else {
      return { status: "due-soon", days: diffDays };
    }
  };

  if (loading) {
    return (
      <div className="return-page">
        <h1 className="page-title">Return Books</h1>
        <div className="loading">Loading active lendings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="return-page">
        <h1 className="page-title">Return Books</h1>
        <div className="error-message">{error}</div>
        <button onClick={fetchActiveLendings} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="return-page">
      <h1 className="page-title">Return Books</h1>
      <p className="page-subtitle">
        {lendings.length} active borrowed book{lendings.length !== 1 ? 's' : ''}
      </p>

      {lendings.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>No books to return</h3>
          <p>All books have been returned.</p>
          <button onClick={fetchActiveLendings} className="refresh-btn">
            Refresh
          </button>
        </div>
      )}

      <div className="return-list">
        {lendings.map((record) => {
          const dueStatus = getDueStatus(record.dueDate);
          
          return (
            <div className="return-card" key={record._id}>
              <div className="return-info">
                <h4>{record.book?.title || "Unknown Book"}</h4>
                <div className="info-details">
                  <p><strong>Author:</strong> {record.book?.author || "Unknown"}</p>
                  <p><strong>Borrower:</strong> {record.borrower?.name || "Unknown"}</p>
                  <p><strong>Email:</strong> {record.borrower?.email || "Unknown"}</p>
                  <p><strong>Issued:</strong> {new Date(record.issueDate).toLocaleDateString()}</p>
                  <p><strong>Due:</strong> {new Date(record.dueDate).toLocaleDateString()}</p>
                  
                  {/* Due status indicator */}
                  <div className={`due-status ${dueStatus.status}`}>
                    {dueStatus.status === "overdue" && (
                      <span>⚠️ Overdue by {dueStatus.days} day{dueStatus.days !== 1 ? 's' : ''}</span>
                    )}
                    {dueStatus.status === "due-today" && (
                      <span>⚠️ Due today!</span>
                    )}
                    {dueStatus.status === "due-soon" && (
                      <span>Due in {dueStatus.days} day{dueStatus.days !== 1 ? 's' : ''}</span>
                    )}
                  </div>
                </div>
              </div>

              <button
                className="return-btn"
                onClick={() => handleReturn(record._id)}
                disabled={returning === record._id}
              >
                {returning === record._id ? (
                  <>
                    <span className="spinner"></span>
                    Returning...
                  </>
                ) : (
                  "Return Book"
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReturnBook;