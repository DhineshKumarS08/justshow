import { useEffect, useState } from "react";
import { getLimitedMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);

  const loadMovies = async () => {
    try {
      const res = await getLimitedMovies();   // fetch ONLY 8 movies
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  return (
    <div className="min-h-screen pt-24 px-8 text-white relative">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-yellow-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16 relative z-10 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Experience the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
            Future of Cinema
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8 font-light">
          Book your tickets for the latest blockbusters instantly. Premium seating, immersive sound, and an unforgettable experience await.
        </p>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-2 h-10 bg-gradient-to-b from-yellow-400 to-red-500 rounded-full"></div>
          <h2 className="text-3xl font-bold">Featured Movies</h2>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-16 text-center pb-12">
          <Link to="/movies">
            <button className="px-10 py-4 text-lg bg-gradient-to-r from-yellow-500 to-orange-600 text-black font-bold rounded-full shadow-lg shadow-orange-500/20 hover:scale-105 hover:shadow-orange-500/40 transition-all duration-300">
              Explore All Movies
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
