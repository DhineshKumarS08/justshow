import { useLocation, Link } from "react-router-dom";

const BookingSuccess = () => {
    const location = useLocation();
    const booking = location.state?.booking;

    if (!booking) {
        return (
            <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
                <h1 className="text-3xl mb-4">No Booking Found</h1>
                <Link to="/" className="text-yellow-500 hover:underline">Go Home</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center border border-gray-700">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-gray-400 mb-6">Your tickets have been successfully booked.</p>

                <div className="bg-gray-700 p-4 rounded-lg mb-6 text-left space-y-2">
                    <p><span className="text-gray-400">Booking ID:</span> <span className="float-right font-mono">{booking.bookingId}</span></p>
                    <p><span className="text-gray-400">Seats:</span> <span className="float-right">{booking.seats.join(", ")}</span></p>
                    <p><span className="text-gray-400">Total Price:</span> <span className="float-right font-bold text-yellow-500">₹{booking.totalPrice}</span></p>
                </div>

                <Link
                    to="/"
                    className="block w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default BookingSuccess;
