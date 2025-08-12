import { getImageUrl } from '../api/tmdb';
import '../styles/MovieCard.css';

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      {movie.poster_path && (
        <img src={getImageUrl(movie.poster_path)} alt={movie.title} />
      )}
      <h3>{movie.title}</h3>
      <p>⭐ {movie.vote_average}</p>
    </div>
  );
}
