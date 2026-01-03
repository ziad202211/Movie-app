import { useFavorites } from '../context/FavoritesContext';
import { useNavigate } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(movie.id);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/movies/${movie.id}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(movie.id);
  };

  return (
    <div 
      className="card h-100"
      onClick={handleCardClick}
      style={{
        background: '#1a1a1a',
        border: '1px solid #2a2a2a',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
      }}
    >
      <div style={{ 
        height: '350px',
        width: '100%',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img 
          src={movie.image} 
          alt={movie.title || 'Movie poster'} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          padding: '4px 8px',
          borderRadius: '4px',
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '0.9rem',
          '@media (max-width: 576px)': {
            top: '8px',
            right: '8px',
            padding: '3px 6px',
            fontSize: '0.8rem'
          }
        }}>
          ⭐ {movie.rating}
        </div>
      </div>
      
      <div style={{ 
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        flex: '1',
        '@media (max-width: 576px)': {
          padding: '0.75rem'
        }
      }}>
        <h3 style={{
          color: '#fff',
          fontSize: '1.1rem',
          margin: '0 0 0.5rem 0',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          minHeight: '3rem',
          lineHeight: '1.4',
          '@media (max-width: 576px)': {
            fontSize: '1rem',
            margin: '0 0 0.4rem 0',
            minHeight: '2.8rem'
          }
        }}>
          {movie.title || 'Untitled Movie'}
        </h3>
        
        <p style={{
          color: '#aaa',
          fontSize: '0.9rem',
          margin: '0 0 1rem 0',
          '@media (max-width: 576px)': {
            fontSize: '0.8rem',
            margin: '0 0 0.8rem 0'
          }
        }}>
          {movie.year} • {movie.genre}
        </p>
        
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          marginTop: 'auto',
          paddingTop: '0.75rem',
          '@media (max-width: 576px)': {
            gap: '0.5rem',
            paddingTop: '0.5rem'
          }
        }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/movies/${movie.id}`);
            }}
            style={{
              flex: 1,
              padding: '0.5rem',
              backgroundColor: 'transparent',
              border: '1px solid #444',
              color: '#fff',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '1rem',
              whiteSpace: 'nowrap',
              '@media (max-width: 576px)': {
                padding: '0.4rem',
                fontSize: '0.85rem'
              }
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderColor = '#666';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = '#444';
            }}
          >
            View Details
          </button>
          
          <button
            onClick={handleFavoriteClick}
            style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: isFavorite ? '#d70913' : '#333',
              border: 'none',
              borderRadius: '4px',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '1.2rem',
              flexShrink: 0,
              '@media (max-width: 576px)': {
                width: '36px',
                height: '36px',
                fontSize: '1.1rem'
              }
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = isFavorite ? '#b50710' : '#444';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = isFavorite ? '#d70913' : '#333';
            }}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
}