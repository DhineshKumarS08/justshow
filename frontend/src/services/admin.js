import axios from "axios";
import api from "./api";

const TMDB_KEY = "9222149a4d3fc219a5179c926ec5b503";

// SEARCH TMDB MOVIES
export const searchTMDB = async (query) => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${query}`
  );

  return res.data.results.map((m) => ({
    id: m.id,
    title: m.title,
    poster: m.poster_path,
    overview: m.overview
  }));
};

// IMPORT MOVIE TO DATABASE
export const importMovie = async (movieId) => {
  try {
    await api.post("/movies/import", { movieId });
    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
};
