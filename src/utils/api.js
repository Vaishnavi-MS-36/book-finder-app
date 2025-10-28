import axios from 'axios';

const BASE_URL = 'https://openlibrary.org';

export const searchBooks = async (query, searchType = 'title', page = 1, limit = 20) => {
  try {
    let searchParam = '';
    
    if (searchType === 'title') {
      searchParam = `title=${encodeURIComponent(query)}`;
    } else if (searchType === 'author') {
      searchParam = `author=${encodeURIComponent(query)}`;
    } else if (searchType === 'subject') {
      searchParam = `subject=${encodeURIComponent(query)}`;
    }
    
    const offset = (page - 1) * limit;
    const response = await axios.get(
      `${BASE_URL}/search.json?${searchParam}&limit=${limit}&offset=${offset}`
    );
    
    return response.data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

export const getCoverUrl = (coverId, size = 'M') => {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};