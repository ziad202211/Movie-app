import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import moviesData from '../data/movies.json';
import MovieCard from '../components/MovieCard';

export default function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  // Filter to show only favorites
  const favoriteMovies = moviesData.filter(movie => 
    favorites.includes(movie.id)
  );

  if (favoriteMovies.length === 0) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #141414 0%, #1a1a1a 100%)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h2 style={{ 
          marginBottom: '1rem',
          background: 'linear-gradient(45deg, #d70913, #ff4d4d)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          display: 'inline-block'
        }}>
          No favorite movies yet
        </h2>
        <p style={{ 
          color: '#aaa',
          marginBottom: '1.5rem',
          maxWidth: '500px'
        }}>
          Go to the Movies page and add some movies to your favorites!
        </p>
        <button 
          onClick={() => navigate('/movies')}
          style={{
            padding: '0.75rem 2rem',
            backgroundColor: '#d70913',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500',
            transition: 'all 0.2s',
            ':hover': {
              backgroundColor: '#b50710',
              transform: 'translateY(-2px)'
            }
          }}
        >
          Browse Movies
        </button>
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
        <h1 style={{
          color: 'white',
          marginBottom: '2rem',
          fontWeight: '700',
          background: 'linear-gradient(45deg, #d70913, #ff4d4d)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          display: 'inline-block'
        }}>
          Your Favorite Movies
        </h1>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {favoriteMovies.map((movie) => (
            <div key={movie.id} className="col d-flex">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}