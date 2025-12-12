import { useEffect, useState } from "react";
import { getPaginatedMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const res = await getPaginatedMovies(page, 10);
      setMovies(res.data.movies);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error("Pagination Fetch Error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadMovies();
  }, [page]);

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-yellow-500">All Movies</h1>

      {loading ? (
        <p className="text-center text-xl text-gray-400">Loading movies...</p>
      ) : (
        <>
          {/* Movies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="mt-10 flex justify-center items-center gap-6">
            <button
              onClick={prevPage}
              disabled={page === 1}
              className={`px-4 py-2 rounded font-bold transition 
                ${page === 1 ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-yellow-500 text-black hover:bg-yellow-400"}`}
            >
              ← Previous
            </button>

            <span className="text-xl font-mono text-gray-300">
              Page {page} of {totalPages}
            </span>

            <button
              onClick={nextPage}
              disabled={page === totalPages}
              className={`px-4 py-2 rounded font-bold transition 
                ${page === totalPages ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-yellow-500 text-black hover:bg-yellow-400"}`}
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Movies;
