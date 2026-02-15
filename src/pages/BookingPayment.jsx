import { useLocation, useNavigate } from "react-router-dom";
import { FaGooglePay, FaWallet, FaCreditCard, FaArrowLeft } from "react-icons/fa";

const BookingPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { movie, form, selectedSeats, totalAmount } = location.state || {};

  if (!movie || !form || !selectedSeats) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="bg-gray-900 rounded-2xl p-8 max-w-md w-full shadow-2xl space-y-5">

        {/* Header */}
        <h1 className="text-2xl font-bold text-center">Booking Summary 🎫</h1>

        {/* Summary */}
        <div className="text-gray-300 space-y-1 text-sm">
          <p><b className="text-white">Movie:</b> {movie.title}</p>
          <p><b className="text-white">Name:</b> {form.name}</p>
          <p><b className="text-white">Email:</b> {form.email}</p>
          <p><b className="text-white">Phone:</b> {form.phone}</p>
          <p><b className="text-white">Seats:</b> {selectedSeats.join(", ")}</p>
        </div>

        <p className="text-red-500 text-lg font-bold text-center">
          Total: ₹{totalAmount}
        </p>

        {/* Payment Options */}
        <h2 className="text-lg font-bold mt-3 text-center">Choose Payment Method 💳</h2>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition">
            <FaGooglePay size={22} />
            Pay with UPI
          </button>

          <button className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold transition">
            <FaWallet size={20} />
            Pay with Wallet
          </button>

          <button className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition">
            <FaCreditCard size={20} />
            Pay with Card
          </button>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition"
        >
          <FaArrowLeft />
          Back
        </button>
      </div>
    </div>
  );
};

export default BookingPayment;