import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Favorites from './pages/Favorites';
import MovieDetails from './pages/MovieDetails';
import About from './pages/About';
import Nav from './components/Nav';

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;