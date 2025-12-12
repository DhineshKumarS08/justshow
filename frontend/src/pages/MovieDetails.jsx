import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById } from "../services/api";

function MovieDetails() {
  const { id } = useParams(); // movie ID from URL
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  const loadMovie = async () => {
    try {
      const res = await getMovieById(id);
      setMovie(res.data);
    } catch (err) {
      console.error("Movie fetch error:", err);
    }
  };

  useEffect(() => {
    loadMovie();
  }, []);

  if (!movie) return (
    <div className="min-h-screen pt-28 px-6 flex items-center justify-center">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen pt-28 px-6 pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-80 h-80 bg-yellow-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-12 items-start animate-fade-in">

        {/* Poster Section (Responsive) */}
        <div className="w-full md:w-[350px] lg:w-[400px] flex-shrink-0 relative group">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group-hover:border-yellow-500/30 transition-all duration-500">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          {/* Soft shadow glow behind poster */}
          <div className="absolute -inset-4 bg-yellow-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
        </div>

        {/* Details Section */}
        <div className="flex-1 space-y-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 drop-shadow-sm">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-4 text-sm md:text-base">
              <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-yellow-500 font-semibold">
                {movie.genre}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-blue-400 font-semibold">
                {movie.originalLanguage || "English"}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-gray-300">
                {movie.duration} mins
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-gray-300">
                {new Date(movie.releaseDate).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/5">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
              <span className="w-1 h-6 bg-yellow-500 rounded-full"></span>
              Storyline
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              {movie.description}
            </p>
          </div>

          <button
            onClick={() => navigate(`/movie/${id}/theatres`)}
            className="px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 rounded-xl shadow-lg hover:shadow-red-600/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group"
          >
            Book Tickets
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}

export default MovieDetails;
