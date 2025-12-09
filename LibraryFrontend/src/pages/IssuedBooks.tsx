import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../style/IssuedBooks.css';

const IssuedBooks: React.FC = () => {
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIssuedBooks();
  }, []);

  const fetchIssuedBooks = async () => {
    try {
      const response = await axios.get(
        'http://localhost:4000/issued-books',
        { withCredentials: true }
      );
      setIssuedBooks(response.data);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="issued-books-page">
      <div className="issued-header">
        <h1>Issued Books List</h1>
      </div>

      <div className="issued-table-container">
        <table className="issued-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Book Name</th>
              <th>Borrower</th>
              <th>Issue Date</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {issuedBooks.map((book: any, index) => (
              <tr key={book._id}>
                <td>{index + 1}</td>
                <td>{book.book?.title || 'N/A'}</td>
                <td>{book.borrower?.name || 'N/A'}</td>
                <td>{new Date(book.issueDate).toLocaleDateString()}</td>
                <td>{new Date(book.dueDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssuedBooks;