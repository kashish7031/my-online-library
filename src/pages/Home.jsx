// src/pages/Home.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { categories } from '../data';

const Home = () => {
  // Get all books from the Redux store
  const books = useSelector((state) => state.books.list);
  
  // Get a few books to display as "popular" 
  const popularBooks = books.slice(0, 3);

  return (
    <div className="home-page">
      <header className="welcome-header">
        <h1>Welcome to the Online Library</h1> 
        <p>Explore our collection of books, add your own, and more.</p>
      </header>

      <section className="categories-section">
        <h2>Book Categories</h2> 
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category}>
              <Link to={`/books/${category}`}>{category}</Link>
            </li>
          ))}
          <li>
            <Link to="/books">View All</Link>
          </li>
        </ul>
      </section>

      <section className="popular-books">
        <h2>Popular Books</h2> 
        <div className="book-list">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;