import React, { useState, ChangeEvent, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios, { AxiosError } from "axios";
import "../style/AddBook.css";

interface BookFormData {
  title: string;
  author: string;
  totalCopies: number;
}

const AddBook: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<BookFormData>({
    title: "",
    author: "",
    totalCopies: 1,
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "totalCopies" ? parseInt(value) || 1 : value
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

  // Handle submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("author", formData.author);
      formDataToSend.append("totalCopies", formData.totalCopies.toString());

      if (image) {
        formDataToSend.append("image", image);
      }

      const response = await axios.post(
        "http://localhost:4000/add-book",
        formDataToSend,
        {
          headers: { 
            "Content-Type": "multipart/form-data" 
          },
          withCredentials: true,
        }
      );

      console.log("Response:", response.data);

      if (response.data.success) {
        alert("Book added successfully!");
        navigate("/");
      } else {
        setError(response.data.message || "Failed to add book.");
      }
    } catch (err) {
      const axiosError = err as AxiosError;
      
      if (axiosError.response?.status === 401) {
        setError("Unauthorized - Please login first");
      } else {
        setError("Failed to add book. Please try again.");
      }
      console.error("Error adding book:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-book-page">
      <div className="add-book-header">
        <div className="header-left">
          <Link to="/" className="back-link">
            ← Back to Books
          </Link>
          <h1>Add New Book</h1>
          <p className="subtitle">Add a new book to the library collection</p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      <div className="add-book-form-container">
        <form onSubmit={handleSubmit} className="add-book-form">
          <div className="form-section">
            <h2 className="section-title">
              <span className="section-icon">📚</span>
              Book Information
            </h2>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Book Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter book title"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="author">Author *</label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Enter author name"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="totalCopies">Total Copies *</label>
                <input
                  type="number"
                  id="totalCopies"
                  name="totalCopies"
                  value={formData.totalCopies}
                  onChange={handleChange}
                  min="1"
                  max="100"
                  required
                  disabled={loading}
                />
                <p className="input-note">
                  Available copies will be set equal to total copies
                </p>
              </div>

              <div className="form-group">
                <label htmlFor="image">Book Cover Image</label>
                <div className="image-upload-container">
                  <label htmlFor="image" className="image-upload-label">
                    <span className="upload-icon">📷</span>
                    <span className="upload-text">
                      {image ? "Change Image" : "Choose Image"}
                    </span>
                  </label>

                  <input
                    type="file"
                    id="image"
                    name="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={loading}
                    className="image-input"
                  />
                </div>
                <p className="input-note">
                  Optional. Supported formats: JPG, PNG, GIF
                </p>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/">
              <button type="button" className="cancel-btn" disabled={loading}>
                Cancel
              </button>
            </Link>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Adding Book...
                </>
              ) : (
                <>
                  <span className="submit-icon">✓</span>
                  Add Book to Library
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;