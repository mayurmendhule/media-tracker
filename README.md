# 🎬 📚 Media Tracker

A React application to search, track, and rate your favorite movies and books!
Link 
https://mayurmendhule.github.io/media-tracker/

## Features

- 🔍 Search for movies using OMDB API
- 📖 Search for books using Google Books API
- ⭐ Rate your movies and books (1-5 stars)
- 💾 Persistent storage using localStorage
- 🎨 Beautiful, modern UI with gradient design
- 📱 Responsive layout

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your OMDB API Key

1. Visit [http://www.omdbapi.com/apikey.aspx](http://www.omdbapi.com/apikey.aspx)
2. Select the FREE tier (1,000 daily requests)
3. Enter your email and activate your key
4. Check your email for the API key

### 3. Configure API Key

Open `src/utils/api.js` and replace `YOUR_OMDB_API_KEY` with your actual API key:

```javascript
const OMDB_API_KEY = 'your-actual-key-here'
```

**Note:** Google Books API doesn't require a key for basic usage!

### 4. Run the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## How to Use

1. **Switch Tabs**: Click between Movies 🎬 and Books 📚
2. **Search**: Enter a movie or book title and click Search
3. **Add to Collection**: Click "Add to Collection" on any search result
4. **Rate Items**: Click the stars to rate your movies/books
5. **Remove Items**: Click the "Remove" button to delete from your collection

## Project Structure

```
media-tracker/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx      # Search input component
│   │   ├── ResultsGrid.jsx    # Display search results
│   │   ├── Collection.jsx     # Display user's collection
│   │   └── StarRating.jsx     # Star rating component
│   ├── utils/
│   │   └── api.js             # API calls to OMDB & Google Books
│   ├── App.jsx                # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Key Concepts Practiced

- **React Hooks**: useState, useEffect
- **Component Composition**: Breaking UI into reusable components
- **API Integration**: Fetching data from external APIs
- **Local Storage**: Persisting data across sessions
- **State Management**: Managing app-wide state
- **Event Handling**: Forms, buttons, user interactions
- **Conditional Rendering**: Showing different UI based on state

## Future Enhancements

- Add filtering and sorting to your collection
- Add notes/reviews for each item
- Export your collection as JSON/CSV
- Add detailed view with more info about each movie/book
- Add "watched/read" status toggle
- Dark mode theme
- Search filters (by year, genre, etc.)

## Technologies Used

- React 18
- Vite
- OMDB API
- Google Books API
- CSS3 (with gradients and modern features)

## License

MIT - Feel free to use this project for learning!
