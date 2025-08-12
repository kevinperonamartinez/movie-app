import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

export function getImageUrl(path) {
  return `${IMAGE_URL}${path}`;
}

export async function getTrending() {
  const res = await axios.get(`${BASE_URL}/trending/movie/week`, {
    params: { api_key: API_KEY }
  });
  return res.data.results;
}

export async function searchMovies(query) {
  const res = await axios.get(`${BASE_URL}/search/movie`, {
    params: { api_key: API_KEY, query }
  });
  return res.data.results;
}
