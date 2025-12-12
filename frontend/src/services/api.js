import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ========================================================
// MOVIE API FUNCTIONS
// ========================================================

// 1. HOME PAGE → 8 movies only
export const getLimitedMovies = () => api.get("/movies/limited");

// 2. MOVIES PAGE → paginated list
export const getPaginatedMovies = (page = 1, limit = 10) =>
  api.get(`/movies/paginated?page=${page}&limit=${limit}`);

// 3. MOVIE DETAILS PAGE → get by ID
export const getMovieById = (id) => api.get(`/movies/${id}`);

// 4. ADMIN: import movie
export const importMovie = (tmdbId) =>
  api.post("/movies/import", { tmdbId });

// 5. ADMIN: add movie manually
export const addMovie = (movieData) => api.post("/movies/add", movieData);

export default api;
