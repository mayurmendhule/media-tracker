// API Keys - You'll need to get your own free keys:
// OMDB API: http://www.omdbapi.com/apikey.aspx
// Google Books API: No key needed for basic usage

const OMDB_API_KEY = '83432355' // Replace with your key
const OMDB_BASE_URL = 'https://www.omdbapi.com/'
const GOOGLE_BOOKS_BASE_URL = 'https://www.googleapis.com/books/v1/volumes'

export async function searchMovies(query) {
  try {
    const response = await fetch(
      `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}&type=movie`
    )
    
    const data = await response.json()
    
    if (data.Response === 'False') {
      throw new Error(data.Error || 'No movies found')
    }
    
    // Transform to our format
    return data.Search.map(movie => ({
      imdbID: movie.imdbID,
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster !== 'N/A' ? movie.Poster : null,
      type: 'movie'
    }))
  } catch (error) {
    throw new Error(`Failed to search movies: ${error.message}`)
  }
}

export async function searchBooks(query) {
  try {
    const response = await fetch(
      `${GOOGLE_BOOKS_BASE_URL}?q=${encodeURIComponent(query)}&maxResults=20`
    )
    
    const data = await response.json()
    
    if (!data.items || data.items.length === 0) {
      throw new Error('No books found')
    }
    
    // Transform to our format
    return data.items.map(book => ({
      id: book.id,
      title: book.volumeInfo.title,
      author: book.volumeInfo.authors?.join(', ') || 'Unknown Author',
      year: book.volumeInfo.publishedDate?.split('-')[0] || 'N/A',
      poster: book.volumeInfo.imageLinks?.thumbnail || null,
      type: 'book'
    }))
  } catch (error) {
    throw new Error(`Failed to search books: ${error.message}`)
  }
}




/**TOA
The OMDb API

donotreply@omdbapi.com

Date:
16-02-2026 23:20:33
Subject:
API Key
Here is your key: 83432355

Please append it to all of your API requests,

OMDb API: http://www.omdbapi.com/?i=tt3896198&apikey=83432355

Click the following URL to activate your key: http://www.omdbapi.com/apikey.aspx?VERIFYKEY=d0c3c2fe-31e1-4230-9006-83ad47ab4681
If you did not make this request, please disregard this email. **/