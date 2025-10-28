import { useState, useEffect } from 'react';
import { searchBooks } from '../utils/api';

export const useBookSearch = (query, searchType, page) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      setTotalResults(0);
      return;
    }

    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await searchBooks(query, searchType, page);
        setBooks(data.docs || []);
        setTotalResults(data.numFound || 0);
      } catch (err) {
        setError('Failed to fetch books. Please try again.');
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchBooks();
    }, 500); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [query, searchType, page]);

  return { books, loading, error, totalResults };
};