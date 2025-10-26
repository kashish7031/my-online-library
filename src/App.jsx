// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BrowseBooks from './pages/BrowseBooks';
import BookDetails from './pages/BookDetails';
import AddBook from './pages/AddBook';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* These routes will HAVE the Navbar */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="books" element={<BrowseBooks />} />
          <Route path="books/:category" element={<BrowseBooks />} /> 
          <Route path="book/:id" element={<BookDetails />} /> 
          <Route path="add-book" element={<AddBook />} />
        </Route>
        
        {/* This route will NOT have the Navbar */}
        <Route path="*" element={<NotFound />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;