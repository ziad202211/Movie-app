import React from 'react';
import styles from './MovieThumbnails.module.css';

const MovieThumbnails = ({ movies, currentMovieId, onThumbnailClick }) => {
  return (
    <div className={styles.thumbnailsContainer}>
      {movies.map((movie) => (
        <div key={movie.id} className={styles.thumbnailWrapper}>
          <img
            src={movie.image}
            alt={movie.title}
            onClick={() => onThumbnailClick(movie)}
            className={`${styles.thumbnail} ${
              movie.id === currentMovieId ? styles.active : ''
            }`}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
};

export default React.memo(MovieThumbnails);
