import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const handleImageError = (e) => {
    e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
  };

  return (
    <Link
      to={`/movie/${movie._id}`}
      className="block group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-yellow-500/20 hover:border-yellow-500/50"
    >
      {/* Image Container */}
      <div className="aspect-[2/3] overflow-hidden relative">
        <img
          src={movie.poster}
          alt={movie.title}
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>

        {/* Language Badge */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-md z-10 border border-white/10 shadow-lg">
          {movie.originalLanguage || "English"}
        </div>

        {/* Floating Tag */}
        <div className="absolute top-3 right-3 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          Book Now
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-xl font-bold text-white mb-1 truncate drop-shadow-md group-hover:text-yellow-400 transition-colors">
          {movie.title}
        </h3>
        <p className="text-sm text-gray-300 font-medium">{movie.genre}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
