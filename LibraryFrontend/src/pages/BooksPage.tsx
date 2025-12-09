import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import BookCard from "../Components/BookCard"; 
import "../style/BooksPage.css"; 
import { Book } from "../types/library";


interface ApiResponse {
  books: Book[];
  user: any[]; 
}

const BooksPage: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get<ApiResponse>("http://localhost:4000/", {
          withCredentials: true,
        });

        setBooks(res.data.books || []);
      } catch (error) {
        console.error("Error fetching books:", error);
        setError("Failed to load books");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <div className="books-page">
      <div className="books-header">
        <h1>Books Library</h1>
        <Link to="/addbook">
          <button className="add-book-btn">ADD BOOK</button>
        </Link>
      </div>

      <div className="books-grid">
        {books.length === 0 ? (
          <p>No books found.</p>
        ) : (
          books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BooksPage;