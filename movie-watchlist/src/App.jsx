import React, { useState } from 'react';
import './App.css';

function App() {
  // State for movies array
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", genre: "Action", watched: false },
    { id: 2, title: "The Shawshank Redemption", genre: "Drama", watched: true },
    { id: 3, title: "The Dark Knight", genre: "Action", watched: false },
  ]);

  // State for form inputs
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Action');
  
  // State for filter
  const [filter, setFilter] = useState('All');

  // Function to add a new movie
  const addMovie = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    const newMovie = {
      id: Date.now(), // Creates unique ID
      title: title.trim(),
      genre: genre,
      watched: false
    };
    
    setMovies([newMovie, ...movies]);
    setTitle('');
  };

  // Function to toggle watched status
  const toggleWatched = (id) => {
    setMovies(movies.map(movie => 
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    ));
  };

  // Function to delete a movie
  const deleteMovie = (id) => {
    setMovies(movies.filter(movie => movie.id !== id));
  };

  // Function to filter movies based on current filter
  const getFilteredMovies = () => {
    switch(filter) {
      case 'Watched':
        return movies.filter(movie => movie.watched);
      case 'Unwatched':
        return movies.filter(movie => !movie.watched);
      default:
        return movies;
    }
  };

  // Derived state - computed values
  const totalMovies = movies.length;
  const watchedCount = movies.filter(movie => movie.watched).length;
  const unwatchedCount = totalMovies - watchedCount;
  const filteredMovies = getFilteredMovies();

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎬 Movie Watchlist Manager</h1>
      </header>

      <main className="container">
        {/* SECTION 1: Add Movie Form */}
        <section className="form-section">
          <h2>Add New Movie</h2>
          <form onSubmit={addMovie} className="movie-form">
            <div className="form-group">
              <label htmlFor="title">Movie Title</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter movie title"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="genre">Genre</label>
              <select
                id="genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="Action">Action</option>
                <option value="Drama">Drama</option>
                <option value="Comedy">Comedy</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Horror">Horror</option>
                <option value="Romance">Romance</option>
                <option value="Thriller">Thriller</option>
              </select>
            </div>
            
            <button type="submit" className="add-btn">
              Add Movie
            </button>
          </form>
        </section>

        {/* SECTION 2: Filter Controls */}
        <section className="filter-section">
          <h2>Filter Movies</h2>
          <div className="filter-buttons">
            <button 
              className={filter === 'All' ? 'active' : ''}
              onClick={() => setFilter('All')}
            >
              All ({totalMovies})
            </button>
            <button 
              className={filter === 'Watched' ? 'active' : ''}
              onClick={() => setFilter('Watched')}
            >
              Watched ({watchedCount})
            </button>
            <button 
              className={filter === 'Unwatched' ? 'active' : ''}
              onClick={() => setFilter('Unwatched')}
            >
              Unwatched ({unwatchedCount})
            </button>
          </div>
        </section>

        {/* SECTION 3: Movies List */}
        <section className="movies-section">
          <h2>Movies List ({filteredMovies.length})</h2>
          
          {/* Conditional Rendering */}
          {filteredMovies.length === 0 ? (
            <div className="empty-state">
              {movies.length === 0 ? (
                <p>🎬 Your watchlist is empty. Add your first movie!</p>
              ) : (
                <p>No movies found with the current filter. Try another filter!</p>
              )}
            </div>
          ) : (
            <ul className="movies-list">
              {filteredMovies.map(movie => (
                <li key={movie.id} className="movie-item">
                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <span className={`genre-badge ${movie.genre.toLowerCase()}`}>
                      {movie.genre}
                    </span>
                    <span className={`status-badge ${movie.watched ? 'watched' : 'unwatched'}`}>
                      {movie.watched ? '✅ Watched' : '👁️ Unwatched'}
                    </span>
                  </div>
                  <div className="movie-actions">
                    <button 
                      onClick={() => toggleWatched(movie.id)}
                      className={movie.watched ? 'unwatch-btn' : 'watch-btn'}
                    >
                      {movie.watched ? 'Mark Unwatched' : 'Mark Watched'}
                    </button>
                    <button 
                      onClick={() => deleteMovie(movie.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          
          {/* Extra Conditional Message */}
          {watchedCount === totalMovies && totalMovies > 0 && (
            <div className="achievement-message">
              🎉 Congratulations! You've watched all movies in your list!
            </div>
          )}
        </section>

        {/* SECTION 4: Summary (Derived State) */}
        <section className="summary-section">
          <h2>📊 Watchlist Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Movies</h3>
              <p className="stat-number">{totalMovies}</p>
            </div>
            <div className="stat-card">
              <h3>Watched</h3>
              <p className="stat-number">{watchedCount}</p>
            </div>
            <div className="stat-card">
              <h3>Unwatched</h3>
              <p className="stat-number">{unwatchedCount}</p>
            </div>
            <div className="stat-card">
              <h3>Completion</h3>
              <p className="stat-number">
                {totalMovies > 0 ? `${Math.round((watchedCount / totalMovies) * 100)}%` : '0%'}
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <footer>
        <p>Movie Watchlist Manager • Built with React • Week 2 Assignment</p>
      </footer>
    </div>
  );
}

export default App;