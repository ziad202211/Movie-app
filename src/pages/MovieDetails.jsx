import { useParams, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { FaPlay } from 'react-icons/fa';
import { useEffect, useState } from 'react';

export default function MovieDetails() {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useFavorites();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading movie data
    const fetchMovie = async () => {
      try {
        // In a real app, you would fetch the movie data from an API
        const response = await import('../data/movies.json');
        const foundMovie = response.default.find(m => m.id === parseInt(id));
        setMovie(foundMovie);
      } catch (error) {
        console.error('Error fetching movie:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const isFavorite = favorites.includes(parseInt(id));

  const handleTrailer = () => {
    if (movie?.trailer) {
      window.open(movie.trailer, '_blank', 'noopener,noreferrer');
    }
  };

  if (loading) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #141414 0%, #1a1a1a 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #141414 0%, #1a1a1a 100%)',
        minHeight: '100vh',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h2>Movie not found</h2>
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #141414 0%, #1a1a1a 100%)',
      minHeight: '100vh',
      padding: '2rem 0'
    }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <img
              src={movie.image}
              className="img-fluid rounded-3 shadow-lg"
              alt={movie.title}
              style={{ 
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
                border: '1px solid #333'
              }}
            />
          </div>
          
          <div className="col-lg-8">
            <div className="d-flex justify-content-between align-items-start mb-4">
              <div>
                <h1 className="text-white mb-2">{movie.title}</h1>
                <p className="text-white-50 h5 mb-4">
                  {movie.year} • {movie.genre} • ⭐ {movie.rating}
                </p>
              </div>
              
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-danger d-flex align-items-center"
                  onClick={handleTrailer}
                  style={{ 
                    height: '40px',
                    gap: '8px'
                  }}
                >
                  <FaPlay /> Trailer
                </button>
                <button
                  className={`btn ${isFavorite ? 'btn-danger' : 'btn-outline-danger'} d-flex align-items-center justify-content-center`}
                  onClick={() => toggleFavorite(parseInt(movie.id))}
                  style={{ 
                    width: '40px', 
                    height: '40px',
                    fontSize: '1.2rem'
                  }}
                  title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {isFavorite ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
            
            <div className="card bg-dark text-white border-secondary mb-4">
              <div className="card-body">
                <h5 className="card-title text-white">Overview</h5>
                <p className="card-text text-white-50">{movie.desc}</p>
              </div>
            </div>
            
            <div className="d-flex gap-2">
              <button 
                className="btn btn-danger px-4"
                onClick={() => navigate(-1)}
              >
                ← Back to Movies
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}