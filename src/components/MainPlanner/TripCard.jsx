export default function TripCard({ trip, addTrip }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <img src={trip.image} alt={trip.title} className="h-40 w-full object-cover" />

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold">{trip.title}</h2>
        <p className="text-gray-600 mb-4">${trip.price}</p>

        <button
          onClick={() => addTrip(trip)}
          className="bg-[#1A2B4A] text-white py-2 rounded-lg hover:bg-[#405988] hover:cursor-pointer"
        >
          Add Trip
        </button>
      </div>
    </div>
  );
}