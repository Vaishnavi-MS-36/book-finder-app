#  Book Finder Application

A modern, responsive web application that helps users search and discover books using the Open Library API.

## Features

- **Multiple Search Options**: Search books by title, author, or subject
- **Real-time Search**: Debounced search for better performance
- **Pagination**: Navigate through search results easily
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Book Covers**: Displays book cover images when available
- **Error Handling**: Graceful error messages and loading states
- **Clean UI**: Modern design with Tailwind CSS

## Technology Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **API**: Open Library Search API

## Installation & Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd book-finder-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser at `http://localhost:5174`

## Build for Production
```bash
npm run build
```

## Usage

1. Select search type (Title, Author, or Subject)
2. Enter your search query
3. Click "Search" or press Enter
4. Browse through results using pagination
5. View book details including cover, author, and publication year

##  Key Features Implemented

### Search Functionality
- Search by title, author, or subject
- Debounced search (500ms delay)
- Real-time results

### UI/UX
- Loading spinner during API calls
- Error messages for failed requests
- Empty state when no results found
- Responsive grid layout
- Smooth page transitions

### Performance
- Custom React hooks for state management
- Optimized re-renders
- Efficient API calls

## Project Structure
```
book-finder-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx      # Search input and filters
│   │   ├── BookCard.jsx       # Individual book display
│   │   ├── BookGrid.jsx       # Grid layout for books
│   │   ├── Pagination.jsx     # Page navigation
│   │   ├── LoadingSpinner.jsx # Loading state
│   │   └── ErrorMessage.jsx   # Error display
│   ├── hooks/
│   │   └── useBookSearch.js   # Custom hook for API calls
│   ├── utils/
│   │   └── api.js             # API utility functions
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # Application entry point
│   └── index.css              # Global styles
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## API Information

This application uses the Open Library Search API:
- Base URL: `https://openlibrary.org`
- Endpoint: `/search.json`
- No authentication required
- Free to use

## User Persona: Alex

**Occupation**: College Student

**Needs**: 
- Quick book searches for research and leisure
- Multiple search methods (title, author, subject)
- Easy-to-use interface
- Access to book information and covers

## Future Enhancements

- [ ] Book details modal with more information
- [ ] Save favorite books to localStorage
- [ ] Advanced filters (publication year, language)
- [ ] Reading list feature
- [ ] Book recommendations
- [ ] Dark mode toggle

## License

This project is open source and available for educational purposes.

## Acknowledgments

- Open Library API for providing free book data
- Vite for the fast development experience
- Tailwind CSS for the utility-first styling approach