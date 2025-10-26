// src/pages/BrowseBooks.jsx
import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import BookCard from '../components/BookCard';

const BrowseBooks = () => {
  const { category } = useParams(); // Get category from dynamic route 
  const books = useSelector((state) => state.books.list);
  const [searchTerm, setSearchTerm] = useState(''); // State for search bar 

  // Memoized filtering logic
  const filteredBooks = useMemo(() => {
    let booksToFilter = books;

    // 1. Filter by category if one is selected 
    if (category) {
      booksToFilter = booksToFilter.filter(
        (book) => book.category.toLowerCase() === category.toLowerCase()
      );
    }

    // 2. Filter by search term 
    if (searchTerm) {
      booksToFilter = booksToFilter.filter(
        (book) =>
          book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return booksToFilter;
  }, [books, category, searchTerm]);

  return (
    <div className="browse-page">
      <h2>{category ? `${category} Books` : 'All Books'}</h2>

      {/* Search Bar */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search by title or author..." 
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Book List */}
      <div className="book-list">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            // Each book links to its details page 
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p>No books found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default BrowseBooks;