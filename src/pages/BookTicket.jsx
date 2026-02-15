import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const rows = 5;
const cols = 8;
const price = 150;

// Hardcoded example booked seats
const bookedSeats = ["0-1", "1-3", "2-4", "3-6"];

const BookTicket = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const { movie, form } = location.state; // get data from previous page

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    if (!selectedSeats.includes(seat)) {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const removeSeat = (seat) => {
    setSelectedSeats(selectedSeats.filter(s => s !== seat));
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      toast.error("Select at least one seat!");
      return;
    }

    // Navigate to payment/summary page with all booking info
    navigate(`/book/${id}/payment`, {
      state: { movie, form, selectedSeats, totalAmount: selectedSeats.length * price }
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h2 className="text-2xl font-bold mb-6">🎬 SCREEN THIS WAY</h2>

      {/* Seat Grid */}
      <div className="space-y-3 mb-6">
        {[...Array(rows)].map((_, r) => (
          <div key={r} className="flex gap-3 justify-center">
            {[...Array(cols)].map((_, c) => {
              const seat = `${r}-${c}`;
              const isBooked = bookedSeats.includes(seat);
              const isSelected = selectedSeats.includes(seat);

              let color = "bg-green-500"; // available
              if (isBooked) color = "bg-red-500 cursor-not-allowed"; // booked
              if (isSelected) color = "bg-blue-500"; // selected

              return (
                <button
                  key={seat}
                  onClick={() => toggleSeat(seat)}
                  onDoubleClick={() => removeSeat(seat)}
                  disabled={isBooked}
                  className={`w-10 h-10 rounded font-bold text-sm ${color} transition`}
                  title={`Row ${r + 1}, Seat ${c + 1}`}
                >
                  {c + 1}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-6 text-sm mb-6">
        <span className="flex items-center gap-2"><div className="w-4 h-4 bg-green-500 rounded"></div> Available</span>
        <span className="flex items-center gap-2"><div className="w-4 h-4 bg-blue-500 rounded"></div> Selected</span>
        <span className="flex items-center gap-2"><div className="w-4 h-4 bg-red-500 rounded"></div> Booked</span>
      </div>

      <p className="text-lg mb-4">
        Selected Seats: <b>{selectedSeats.length}</b> | Total: <span className="text-red-500 font-bold">₹{selectedSeats.length * price}</span>
      </p>

      <div className="flex gap-4">
        <button onClick={() => navigate(-1)} className="bg-gray-600 hover:bg-gray-700 transition px-8 py-3 rounded-lg font-semibold">
          🔙 Back
        </button>

        <button onClick={handleContinue} className="bg-red-600 hover:bg-red-700 transition px-8 py-3 rounded-lg font-semibold">
          💳 Continue to Payment
        </button>
      </div>
    </div>
  );
};

export default BookTicket;