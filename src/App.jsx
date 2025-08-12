import { useState, useEffect } from 'react';
import { getTrending, searchMovies } from './api/tmdb';
import MovieList from './components/MovieList';
import './styles/App.css';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchData() {
      const trending = await getTrending();
      setMovies(trending);
    }
    fetchData();
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    if (search.trim() === '') return;
    const results = await searchMovies(search);
    setMovies(results);
  }

  return (
    <div className="app">
      <h1>🎬 Movie App</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar película..."
        />
        <button type="submit">Buscar</button>
      </form>
      <MovieList movies={movies} />
    </div>
  );
}
