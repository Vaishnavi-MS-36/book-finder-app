import { getCoverUrl } from '../utils/api';

const BookCard = ({ book }) => {
  const coverUrl = getCoverUrl(book.cover_i);
  const author = book.author_name?.[0] || 'Unknown Author';
  const publishYear = book.first_publish_year || 'N/A';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="h-64 bg-gray-200 flex items-center justify-center">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={book.title}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div class="text-gray-400 text-4xl">📚</div>';
            }}
          />
        ) : (
          <div className="text-gray-400 text-6xl">📚</div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-800">
          {book.title}
        </h3>
        <p className="text-gray-600 text-sm mb-1">by {author}</p>
        <p className="text-gray-500 text-xs">Published: {publishYear}</p>
      </div>
    </div>
  );
};

export default BookCard;