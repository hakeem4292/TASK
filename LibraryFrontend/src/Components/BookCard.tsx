import React from "react";
import "../style/Book.css";
import { Link } from "react-router-dom"
import { Book } from '../types/library'

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <div className="product-card">
      <img 
        src={book.image || '/default-book-cover.jpg'} 
        className="product-img" 
        alt={book.title} 
      />

      <h2 className="product-title">{book.title}</h2>
      <h4 className="product-author">{book.author}</h4>

      <p className="product-desc">
        Copies: {book.availableCopies} / {book.totalCopies}
      </p>

      <div className="product-bottom">
        <Link to={`/book/${book._id}`}>
          <button className="product-btn">View Details</button>
        </Link>
      </div>
    </div>
  );
};

export default BookCard;