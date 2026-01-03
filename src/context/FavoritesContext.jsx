import { createContext, useContext, useState } from 'react';
import Toast from '../components/Toast';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast({ message });
  };

  const toggleFavorite = (movieId) => {
    setFavorites(prevFavorites => {
      let newFavorites;
      if (prevFavorites.includes(movieId)) {
        newFavorites = prevFavorites.filter(id => id !== movieId);
        showToast('Removed from favorites');
      } else {
        newFavorites = [...prevFavorites, movieId];
        showToast('Added to favorites');
      }
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};