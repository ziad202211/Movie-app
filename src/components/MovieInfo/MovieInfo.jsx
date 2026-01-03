import { FaPlay, FaStar } from 'react-icons/fa';
import styles from './MovieInfo.module.css';
import { useNavigate } from 'react-router-dom';

const MovieInfo = ({ movie }) => {
  const navigate = useNavigate();
  
  const handlePlay = () => {
    navigate('/movies/' + movie.id);
  };

  const handleTrailer = () => {
    if (movie.trailer) {
      window.open(movie.trailer, '_blank', 'noopener,noreferrer');
    } else {
      console.warn('No trailer available for:', movie.title);
    }
  };

  return (
    <div className={styles.movieInfoContainer}>
      <h1 className={styles.movieTitle}>{movie.title}</h1>
      <p className={styles.movieMeta}>
        {movie.year} • {movie.genre} • <FaStar className={styles.starIcon} /> {movie.rating}
      </p>
      <div className={styles.buttonContainer}>
        <button className={styles.playButton} onClick={handlePlay}>
          <FaPlay className={styles.playIcon} /> Play Now
        </button>
        <button className={styles.trailerButton} onClick={handleTrailer}>
          <FaPlay className={styles.trailerIcon} /> Watch Trailer
        </button>
      </div>
    </div>
  );
};

export default MovieInfo;
