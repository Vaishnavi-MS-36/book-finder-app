import { useState } from 'react';

const SearchBar = ({ onSearch, onSearchTypeChange, searchType }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Search books by ${searchType}...`}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Search
          </button>
        </div>
        
        <div className="flex gap-4 justify-center">
          {['title', 'author', 'subject'].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="searchType"
                value={type}
                checked={searchType === type}
                onChange={(e) => onSearchTypeChange(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="capitalize text-gray-700">{type}</span>
            </label>
          ))}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;