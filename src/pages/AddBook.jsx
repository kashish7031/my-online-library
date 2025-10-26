// src/pages/AddBook.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../store/bookSlice';
import { categories } from '../data';

const AddBook = () => {
  const dispatch = useDispatch(); 
  const navigate = useNavigate(); // For redirecting after submit 
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: categories[0],
    description: '',
    rating: '',
  });
  const [errors, setErrors] = useState({}); // For form validation 

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validate the form
  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.author) newErrors.author = 'Author is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (isNaN(formData.rating) || formData.rating < 0 || formData.rating > 5) {
      newErrors.rating = 'Rating must be a number between 0 and 5';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check validation 
    if (validateForm()) {
      // Create new book object
      const newBook = {
        ...formData,
        id: Date.now(), // Simple unique ID
        rating: parseFloat(formData.rating),
      };

      // Dispatch the action to add the book 
      dispatch(addBook(newBook));

      // Redirect to the Browse Books page 
      navigate('/books');
    }
  };

  return (
    <div className="add-book-page">
      <h2>Add a New Book</h2>
      <form onSubmit={handleSubmit} className="add-book-form"> 
        
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
          />
          {errors.author && <span className="error-msg">{errors.author}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
          {errors.description && <span className="error-msg">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (0-5)</label>
          <input
            type="number"
            id="rating"
            name="rating"
            step="0.1"
            min="0"
            max="5"
            value={formData.rating}
            onChange={handleChange}
          />
          {errors.rating && <span className="error-msg">{errors.rating}</span>}
        </div>

        <button type="submit" className="btn">Add Book</button>
      </form>
    </div>
  );
};

export default AddBook;