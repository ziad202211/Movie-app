import React, { useState } from 'react';
import movies from '../data/movies.json';
import MovieThumbnails from '../components/MovieThumbnails/MovieThumbnails';
import MovieInfo from '../components/MovieInfo/MovieInfo';


export default function Home() {
const [currentMovie, setCurrentMovie] = useState(movies[0]);

return (
    <div style={{ position: 'relative'}}>
    {/* Full-width Banner */}
    <div style={{ position: 'relative', width: '100%', height: '95vh' }}>
      <img
        src={currentMovie.banner}
        alt={currentMovie.title}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)',
        zIndex: 1
      }} />
    </div>

    {/* Movie Info Component */}
    <MovieInfo movie={currentMovie} />

    {/* Movie Thumbnails Component */}
    <MovieThumbnails 
      movies={movies}
      currentMovieId={currentMovie.id}
      onThumbnailClick={setCurrentMovie}
    />
</div>
);
}
