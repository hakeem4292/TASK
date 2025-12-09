import React, { useEffect, useState } from "react";
import axios from "axios";
import { Book, Borrower } from "../types/library";
import "../style/IssueReturn.css";

const IssueBook: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [borrowers, setBorrowers] = useState<Borrower[]>([]);
  const [selectedBook, setSelectedBook] = useState<string>("");
  const [selectedBorrower, setSelectedBorrower] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch books
      const booksResponse = await axios.get<Book[]>(
        "http://localhost:4000/books",
        { withCredentials: true }
      );
      setBooks(booksResponse.data);
      
      // Fetch borrowers
      const borrowersResponse = await axios.get<Borrower[]>(
        "http://localhost:4000/borrowers",
        { withCredentials: true }
      );
      setBorrowers(borrowersResponse.data);
      
    } catch (err: any) {
      console.error("Error fetching data:", err);
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleIssue = async () => {
    if (!selectedBook || !selectedBorrower) {
      alert("Please select both a borrower and a book");
      return;
    }

    try {
      setLoading(true);
      
      const bookToIssue = books.find(b => b._id === selectedBook);
      if (bookToIssue && bookToIssue.availableCopies <= 0) {
        alert("This book is not available for issuing");
        return;
      }

      const response = await axios.post(
        "http://localhost:4000/lend", 
        {
          borrowerId: selectedBorrower,
          bookId: selectedBook,
        },
        { withCredentials: true }
      );

      if (response.status === 201) {
        alert("Book issued successfully!");
        
        setSelectedBook("");
        setSelectedBorrower("");
        
        const booksResponse = await axios.get<Book[]>(
          "http://localhost:4000/books",
          { withCredentials: true }
        );
        setBooks(booksResponse.data);
      }
    } catch (err: any) {
      console.error("Error issuing book:", err);
      alert(err.response?.data?.message || "Failed to issue book");
    } finally {
      setLoading(false);
    }
  };

  if (loading && books.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="issue-page">
      
      <h1 className="page-title">Issue Book</h1>
      <p className="page-subtitle">Select a borrower and book to issue</p>

      {error && <div className="error-message">{error}</div>}

      <div className="form-box">

        <div className="form-group">
          <label>Select Borrower *</label>
          <select
            className="form-select"
            value={selectedBorrower}
            onChange={(e) => setSelectedBorrower(e.target.value)}
            disabled={loading}
          >
            <option value="">Choose Borrower</option>
            {borrowers.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} ({b.email})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Select Book *</label>
          <select
            className="form-select"
            value={selectedBook}
            onChange={(e) => setSelectedBook(e.target.value)}
            disabled={loading}
          >
            <option value="">Choose Book</option>
            {books
              .filter((b) => b.availableCopies > 0)
              .map((b) => (
                <option key={b._id} value={b._id}>
                  {b.title} by {b.author} ({b.availableCopies} available)
                </option>
              ))}
          </select>
          {books.filter(b => b.availableCopies > 0).length === 0 && (
            <p className="no-books">No books available for issuing</p>
          )}
        </div>

        <button 
          className="submit-btn" 
          onClick={handleIssue}
          disabled={loading || !selectedBook || !selectedBorrower}
        >
          {loading ? "Processing..." : "Issue Book"}
        </button>
      </div>
    </div>
  );
};

export default IssueBook;