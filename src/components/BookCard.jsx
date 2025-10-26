// src/components/BookCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

// Reusable card component for displaying book info
const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <p>Rating: {book.rating} / 5</p>
      <Link to={`/book/${book.id}`} className="btn">
        View Details 
      </Link>
    </div>
  );
};

export default BookCard;