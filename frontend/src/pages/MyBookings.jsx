import { useEffect, useState } from "react";
import api from "../services/api";

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await api.get("/bookings/my-bookings");
                setBookings(res.data);
            } catch (err) {
                console.error("Fetch bookings failed", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) return <div className="text-center text-white p-10">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold mb-8 text-center text-yellow-500">My Bookings</h1>

            {bookings.length === 0 ? (
                <p className="text-center text-gray-400">No bookings found.</p>
            ) : (
                <div className="max-w-4xl mx-auto space-y-6">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
                                <h2 className="text-2xl font-bold text-white">{booking.show?.movie?.title || "Unknown Movie"}</h2>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === "Confirmed" ? "bg-green-600" : "bg-red-600"}`}>
                                    {booking.status.toUpperCase()}
                                </span>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
                                <div>
                                    <p><span className="font-semibold text-gray-400 block text-xs uppercase">Theatre</span> {booking.show?.theatre?.name}</p>
                                </div>
                                <div>
                                    <p><span className="font-semibold text-gray-400 block text-xs uppercase">Showtime</span> {new Date(booking.show?.date).toLocaleDateString()} at {booking.show?.time}</p>
                                </div>
                                <div>
                                    <p><span className="font-semibold text-gray-400 block text-xs uppercase">Seats</span> {booking.seats.join(", ")}</p>
                                </div>
                                <div>
                                    <p><span className="font-semibold text-gray-400 block text-xs uppercase">Total Price</span> <span className="text-yellow-500 font-bold">₹{booking.totalPrice}</span></p>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-700 text-right text-xs text-gray-500 font-mono">
                                BOOKING ID: {booking.bookingId}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
