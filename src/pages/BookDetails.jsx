// src/pages/BookDetails.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';

const BookDetails = () => {
  const { id } = useParams(); // Get the book ID from the dynamic route 
  const books = useSelector((state) => state.books.list);
  
  // Find the book with the matching ID
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="book-details-page">
        <h2>Book not found</h2>
        <Link to="/books" className="btn">Back to Browse</Link>
      </div>
    );
  }

  return (
    <div className="book-details-page">
      <Link to="/books" className="btn btn-secondary">
        &larr; Back to Browse
      </Link> 
      
      <h2>{book.title}</h2> 
      <h3>by {book.author}</h3> 
      <p className="book-category">Category: {book.category}</p>
      <p className="book-rating">Rating: {book.rating} / 5</p> 
      <h4>Description</h4>
      <p>{book.description}</p> 
    </div>
  );
};

export default BookDetails;