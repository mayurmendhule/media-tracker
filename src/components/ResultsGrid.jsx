function ResultsGrid({ results, onAdd, type, existingIds }) {
  return (
    <div>
      <h2 style={{ marginBottom: '1rem', color: '#333' }}>Search Results</h2>
      <div className="results-grid">
        {results.map((item) => {
          const id = item.id || item.imdbID
          const isAdded = existingIds.includes(id)
          
          return (
            <div key={id} className="result-card">
              {item.poster ? (
                <img src={item.poster} alt={item.title} />
              ) : (
                <div className="no-image">
                  {type === 'movies' ? '🎬' : '📚'}
                </div>
              )}
              <div className="result-card-info">
                <h3>{item.title}</h3>
                <p>{item.year || item.author}</p>
                <button
                  onClick={() => onAdd(item)}
                  disabled={isAdded}
                >
                  {isAdded ? 'Added ✓' : 'Add to Collection'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ResultsGrid
