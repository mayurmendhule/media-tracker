import StarRating from './StarRating'

function Collection({ items, type, onRemove, onUpdateRating }) {
  if (items.length === 0) {
    return (
      <div className="my-collection">
        <h2>My {type === 'movies' ? 'Movies' : 'Books'}</h2>
        <div className="empty-state">
          <h3>Your collection is empty</h3>
          <p>Search and add some {type} to get started!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="my-collection">
      <h2>My {type === 'movies' ? 'Movies' : 'Books'} ({items.length})</h2>
      <div className="collection-grid">
        {items.map((item) => (
          <div key={item.id} className="collection-card">
            {item.poster ? (
              <img src={item.poster} alt={item.title} />
            ) : (
              <div className="no-image">
                {type === 'movies' ? '🎬' : '📚'}
              </div>
            )}
            <div className="collection-card-info">
              <h3>{item.title}</h3>
              <p>{item.year || item.author}</p>
              
              <StarRating
                rating={item.rating}
                onRate={(rating) => onUpdateRating(item.id, rating, type)}
              />
              
              <button
                className="remove-btn"
                onClick={() => onRemove(item.id, type)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Collection
