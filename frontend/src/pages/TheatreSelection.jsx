import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function TheatreSelection() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load theatres from backend (using the new by-movie route)
  const loadTheatres = async () => {
    try {
      const res = await api.get(`/shows/by-movie/${movieId}`);
      setTheatres(res.data);
    } catch (err) {
      console.error("Failed to load theatres", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTheatres();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center text-xl">Loading shows...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 border-l-4 border-yellow-500 pl-4">Select a Theatre</h1>

        {theatres.length === 0 && <p className="text-gray-400">No shows available for this movie yet.</p>}

        <div className="space-y-6">
          {theatres.map((theatre) => (
            <div
              key={theatre._id}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg hover:shadow-xl transition"
            >
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-white">{theatre.name}</h2>
                <p className="text-gray-400 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {theatre.location}
                </p>
              </div>

              <div className="flex gap-3 flex-wrap">
                {theatre.shows.map((show) => (
                  <button
                    key={show.showId}
                    className="px-4 py-2 bg-gray-700 hover:bg-yellow-500 hover:text-black rounded-lg transition-colors border border-gray-600 group"
                    onClick={() => navigate(`/book/${show.showId}`)}
                  >
                    <div className="text-sm font-semibold">{show.time}</div>
                    <div className="text-xs text-gray-400 group-hover:text-black">
                      {show.language || "English"} • {show.screen} ({show.type})
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TheatreSelection;
