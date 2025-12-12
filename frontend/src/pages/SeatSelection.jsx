import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const SeatSelection = () => {
    const { showId } = useParams();
    const navigate = useNavigate();
    const [show, setShow] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState(null);

    // Get User ID from token
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = JSON.parse(atob(token.split('.')[1]));
                setUserId(decoded.id);
            } catch (e) { console.error(e); }
        }
    }, []);

    // Fetch Show Data (Polling)
    useEffect(() => {
        const fetchShow = async () => {
            try {
                const res = await api.get(`/shows/${showId}`);
                setShow(res.data);
            } catch (err) {
                console.error("Failed to fetch show", err);
            } finally {
                setLoading(false);
            }
        };

        fetchShow(); // Initial fetch
        const interval = setInterval(fetchShow, 2000); // Poll every 2s

        return () => clearInterval(interval);
    }, [showId]);

    const handleSeatClick = async (seatLabel) => {
        if (!show) return;

        if (selectedSeats.includes(seatLabel)) {
            // Unlock
            try {
                await api.post("/shows/unlock", { showId, seat: seatLabel });
                setSelectedSeats(prev => prev.filter(s => s !== seatLabel));
            } catch (err) {
                console.error("Unlock failed", err);
            }
        } else {
            // Lock
            try {
                await api.post("/shows/lock", { showId, seat: seatLabel });
                setSelectedSeats(prev => [...prev, seatLabel]);
            } catch (err) {
                alert(err.response?.data?.message || "Failed to lock seat");
                // Refresh data immediately
                const res = await api.get(`/shows/${showId}`);
                setShow(res.data);
            }
        }
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleBooking = async () => {
        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) {
            alert("Razorpay SDK failed to load. Are you online?");
            return;
        }

        try {
            // 1. Create Order
            const orderRes = await api.post("/bookings/order", {
                showId,
                seats: selectedSeats
            });

            const { orderId, amount, currency, keyId } = orderRes.data;

            // 2. Open Razorpay
            const options = {
                key: keyId,
                amount: amount.toString(),
                currency: currency,
                name: "JustShow Movies",
                description: `Booking for ${show.movie.title}`,
                order_id: orderId,
                handler: async function (response) {
                    try {
                        // 3. Verify Payment
                        const verifyRes = await api.post("/bookings/verify", {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            showId,
                            seats: selectedSeats
                        });

                        navigate("/booking-success", { state: { booking: verifyRes.data.booking } });
                    } catch (err) {
                        console.error("Verification failed", err);
                        alert("Payment successful but verification failed. Please contact support.");
                    }
                },
                prefill: {
                    name: "User Name", // Ideally from user context
                    email: "user@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#EAB308" // yellow-500
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (err) {
            console.error("Booking initialization failed", err);
            if (err.response && err.response.data) {
                alert(err.response.data.message);
            }
        }
    };

    if (loading) return <div className="text-center text-white p-10">Loading...</div>;
    if (!show) return <div className="text-center text-white p-10">Show not found</div>;

    // Generate a simple grid
    // Capacity: show.screen.capacity. Let's assume 10 columns.
    const columns = 10;
    const rows = Math.ceil(show.screen.capacity / columns);
    const rowLabels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const calculateTotalPrice = () => {
        return selectedSeats.reduce((total, seat) => {
            const isFirstRow = seat.startsWith("A");
            return total + (isFirstRow ? 60 : 190);
        }, 0);
    };

    return (
        <div className="min-h-screen pt-28 px-6 pb-12 flex flex-col items-center relative overflow-hidden">
            {/* Background Glows */}
            <div className="fixed top-20 left-1/4 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="fixed bottom-0 right-0 w-80 h-80 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 text-center mb-8 animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 to-white drop-shadow-lg">
                    {show.movie.title}
                </h1>
                <p className="text-lg text-gray-400 font-medium tracking-wide">
                    {show.theatre.name} • <span className="text-yellow-500">{show.screen.name}</span>
                </p>
                <div className="mt-2 inline-block px-4 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-sm font-mono text-yellow-500">
                    {new Date(show.date).toLocaleDateString()} — {show.time}
                </div>
            </div>

            {/* Screen Visual */}
            <div className="w-full max-w-2xl perspective-1000 mb-12">
                <div className="w-full h-16 bg-gradient-to-b from-white/20 to-transparent blur-md rounded-[50%_50%_0_0/100%_100%_0_0] transform rotate-x-12 opacity-50"></div>
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent shadow-[0_0_20px_rgba(255,255,255,0.5)] mt-[-4px]"></div>
                <p className="text-center text-xs text-gray-500 mt-4 tracking-[0.3em] font-light">SCREEN</p>
            </div>

            {/* Seats Grid */}
            <div className="grid gap-3 mb-12 p-8 rounded-3xl bg-black/20 backdrop-blur-sm border border-white/5 shadow-2xl"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                {Array.from({ length: rows }).map((_, rIndex) =>
                    Array.from({ length: columns }).map((_, cIndex) => {
                        const seatIndex = rIndex * columns + cIndex;
                        if (seatIndex >= show.screen.capacity) return null;

                        const seatLabel = `${rowLabels[rIndex]}${cIndex + 1}`;
                        const isBooked = show.bookedSeats.includes(seatLabel);

                        // Check locks
                        const lockInfo = show.lockedSeats?.find(l => l.seat === seatLabel);
                        const isLockedByOther = lockInfo && lockInfo.user !== userId;
                        // const isLockedByMe = lockInfo && lockInfo.user === userId; 

                        const isSelected = selectedSeats.includes(seatLabel);
                        const isDisabled = isBooked || isLockedByOther;

                        return (
                            <button
                                key={seatLabel}
                                disabled={isDisabled}
                                onClick={() => handleSeatClick(seatLabel)}
                                title={seatLabel}
                                className={`
                  w-9 h-9 md:w-10 md:h-10 rounded-lg text-xs font-bold transition-all duration-300 transform
                  flex items-center justify-center
                  ${isBooked ? "bg-white/5 text-transparent cursor-not-allowed" :
                                        isLockedByOther ? "bg-red-900/30 text-red-500/50 cursor-not-allowed border border-red-500/20" :
                                            isSelected ? "bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.6)] scale-110 translate-y-[-2px] z-10" :
                                                "bg-white/10 text-gray-400 hover:bg-yellow-500 hover:text-black hover:shadow-[0_0_15px_rgba(234,179,8,0.5)] hover:scale-105 hover:z-10"}
                `}
                            >
                                {!isBooked && seatLabel}
                            </button>
                        );
                    })
                )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 md:gap-8 mb-8 text-sm justify-center bg-black/20 px-8 py-3 rounded-full border border-white/5 backdrop-blur-md">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-white/20 rounded-full"></div> <span className="text-gray-400">Available</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div> <span className="text-white">Selected</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-white/5 rounded-full"></div> <span className="text-gray-600">Booked</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-900/50 border border-red-500/30 rounded-full"></div> <span className="text-red-400">Locked</span></div>
            </div>

            <div className="flex gap-6 mb-8 text-sm bg-white/5 px-6 py-2 rounded-full border border-white/5">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-yellow-500">Row A:</span> <span className="text-white">₹60</span>
                </div>
                <div className="w-px bg-white/10 h-4"></div>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-300">Rows B+:</span> <span className="text-white">₹190</span>
                </div>
            </div>

            {/* Summary Box */}
            <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl animate-fade-in relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                    <span className="text-yellow-500">●</span> Booking Summary
                </h3>

                <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-400">
                        <span>Selected Seats</span>
                        <span className="text-white font-medium">{selectedSeats.join(", ") || "None"}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                        <span>Price Breakdown</span>
                        <span className="text-xs text-gray-500">(Row A: ₹60, Rest: ₹190)</span>
                    </div>
                    <div className="h-px bg-white/10 my-2"></div>
                    <div className="flex justify-between items-center">
                        <span className="text-lg">Total Amount</span>
                        <span className="text-3xl font-bold text-yellow-400">₹{calculateTotalPrice()}</span>
                    </div>
                </div>

                <button
                    disabled={selectedSeats.length === 0}
                    onClick={handleBooking}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform shadow-lg
                ${selectedSeats.length === 0 ? "bg-white/10 text-gray-500 cursor-not-allowed" : "bg-gradient-to-r from-yellow-400 to-orange-600 text-black hover:scale-[1.02] hover:shadow-orange-500/30 active:scale-95"}
            `}
                >
                    {selectedSeats.length === 0 ? "Select Seats" : "Proceed to Payment"}
                </button>
            </div>
        </div>
    );
};

export default SeatSelection;
