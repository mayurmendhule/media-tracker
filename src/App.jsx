import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import ResultsGrid from './components/ResultsGrid'
import Collection from './components/Collection'
import { searchMovies, searchBooks } from './utils/api'

function App() {
  const [activeTab, setActiveTab] = useState('movies') // 'movies' or 'books'
  const [searchResults, setSearchResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [collection, setCollection] = useState({
    movies: [],
    books: []
  })

  // Load collection from localStorage on mount
  useEffect(() => {
    const savedCollection = localStorage.getItem('mediaCollection')
    if (savedCollection) {
      setCollection(JSON.parse(savedCollection))
    }
  }, [])

  // Save collection to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('mediaCollection', JSON.stringify(collection))
  }, [collection])

  const handleSearch = async (query) => {
    if (!query.trim()) return

    setLoading(true)
    setError(null)
    setSearchResults([])

    try {
      let results
      if (activeTab === 'movies') {
        results = await searchMovies(query)
      } else {
        results = await searchBooks(query)
      }
      setSearchResults(results)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const addToCollection = (item) => {
    const type = activeTab
    const newItem = {
      ...item,
      id: item.id || item.imdbID,
      addedAt: new Date().toISOString(),
      rating: 0,
      notes: ''
    }

    setCollection(prev => ({
      ...prev,
      [type]: [...prev[type], newItem]
    }))

    // Remove from search results
    setSearchResults(prev => prev.filter(r => 
      (r.id || r.imdbID) !== (item.id || item.imdbID)
    ))
  }

  const removeFromCollection = (id, type) => {
    setCollection(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item.id !== id)
    }))
  }

  const updateRating = (id, rating, type) => {
    setCollection(prev => ({
      ...prev,
      [type]: prev[type].map(item =>
        item.id === id ? { ...item, rating } : item
      )
    }))
  }

  return (
    <div className="app">
      <div className="header">
        <h1>📚 🎬 Media Tracker</h1>
        <p>Track your favorite movies and books in one place</p>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'movies' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('movies')
            setSearchResults([])
            setError(null)
          }}
        >
          🎬 Movies
        </button>
        <button
          className={`tab ${activeTab === 'books' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('books')
            setSearchResults([])
            setError(null)
          }}
        >
          📚 Books
        </button>
      </div>

      <div className="search-section">
        <SearchBar onSearch={handleSearch} loading={loading} type={activeTab} />
        
        {error && <div className="error">{error}</div>}
        
        {loading && <div className="loading">Searching...</div>}
        
        {searchResults.length > 0 && (
          <ResultsGrid
            results={searchResults}
            onAdd={addToCollection}
            type={activeTab}
            existingIds={collection[activeTab].map(item => item.id)}
          />
        )}
      </div>

      <Collection
        items={collection[activeTab]}
        type={activeTab}
        onRemove={removeFromCollection}
        onUpdateRating={updateRating}
      />
    </div>
  )
}

export default App
