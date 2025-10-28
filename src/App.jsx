import { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookGrid from './components/BookGrid';
import Pagination from './components/Pagination';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { useBookSearch } from './hooks/useBookSearch';

function App() {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('title');
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 20;

  const { books, loading, error, totalResults } = useBookSearch(
    query,
    searchType,
    currentPage
  );

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    setCurrentPage(1);
  };

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center text-gray-800">
            📚 Book Finder
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Discover your next great read
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchBar
          onSearch={handleSearch}
          onSearchTypeChange={handleSearchTypeChange}
          searchType={searchType}
        />

        {error && <ErrorMessage message={error} />}

        {loading && <LoadingSpinner />}

        {!loading && !error && query && (
          <>
            <div className="mb-4 text-center text-gray-700">
              Found <span className="font-semibold">{totalResults}</span> results
            </div>
            <BookGrid books={books} />
            <Pagination
              currentPage={currentPage}
              totalResults={totalResults}
              resultsPerPage={resultsPerPage}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {!query && !loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📖</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Start Your Search
            </h2>
            <p className="text-gray-600">
              Search for books by title, author, or subject
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 py-6 border-t">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
          <p>Powered by Open Library API</p>
        </div>
      </footer>
    </div>
  );
}

export default App;