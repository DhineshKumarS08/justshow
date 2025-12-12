import { useState } from "react";
import { searchTMDB, importMovie } from "../services/admin";

function AdminDashboard() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);

    const data = await searchTMDB(query);
    setResults(data);
    setLoading(false);
  };

  const handleAddMovie = async (id) => {
    const ok = await importMovie(id);
    if (ok) {
      alert("Movie added to database!");
    } else {
      alert("Failed to add movie.");
    }
  };

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-yellow-500">Admin Dashboard</h1>

      <div className="flex gap-4 mb-8 bg-gray-800 p-4 rounded-lg shadow-md">
        <input
          className="flex-1 p-3 rounded bg-gray-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="Search TMDB movies to import..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-yellow-500 text-black font-bold rounded hover:bg-yellow-400 transition"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Search Results</h2>

      {results.length === 0 && !loading && (
        <p className="text-gray-500">No results found. Try searching for a movie.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {results.map((m) => (
          <div
            key={m.id}
            className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 flex flex-col"
          >
            <img
              src={m.poster ? `https://image.tmdb.org/t/p/w300${m.poster}` : "https://via.placeholder.com/300x450"}
              alt=""
              className="w-full rounded-lg mb-3 object-cover aspect-[2/3]"
            />
            <h3 className="font-bold text-lg mb-1 leading-tight">{m.title}</h3>
            <p className="text-xs text-gray-400 mb-4 flex-grow">{m.overview?.substring(0, 60)}...</p>

            <button
              className="w-full py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded transition mt-auto"
              onClick={() => handleAddMovie(m.id)}
            >
              Import Movie
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
