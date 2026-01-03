import { useFavorites } from '../context/FavoritesContext';
import moviesData from '../data/movies.json';
import MovieCard from '../components/MovieCard';
import { FaSearch } from 'react-icons/fa';
import { useState } from 'react';

export default function Movies() {
  // const { favorites } = useFavorites();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-vh-100" style={{
      background: 'linear-gradient(135deg, #141414 0%, #1a1a1a 100%)',
      padding: '1.5rem 0 3rem'
    }}>
      <div className="container px-3 px-sm-4 px-md-3">
        <div className="text-center mb-4 mb-md-5">
          <h1 className="text-white mb-3 mb-md-4" style={{
            fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
            fontWeight: '700',
            background: 'linear-gradient(45deg, #d70913, #ff4d4d)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block',
            lineHeight: '1.2'
          }}>
            Discover Movies
          </h1>
          
          <div className="position-relative mx-auto px-2 px-sm-0" style={{ maxWidth: '600px' }}>
            <div className="input-group">
              <span className="input-group-text bg-dark border-end-0">
                <FaSearch className="text-white-50" />
              </span>
              <input
                type="text"
                className="form-control bg-dark text-white border-start-0"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  borderColor: '#333',
                  boxShadow: 'none',
                  height: '46px',
                  fontSize: '0.95rem'
                }}
              />
            </div>
          </div>
        </div>

        <div className="row row-cols-2 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3 g-sm-4">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="col d-flex">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-4 py-md-5">
            <h4 className="text-white-50 mb-0 mb-sm-2" style={{ fontSize: 'clamp(1rem, 4vw, 1.25rem)' }}>
              No movies found matching "{searchTerm}"
            </h4>
            <button 
              className="btn btn-outline-light mt-3 px-4"
              onClick={() => setSearchTerm('')}
              style={{
                padding: '0.4rem 1.2rem',
                fontSize: '0.9rem'
              }}
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}