export default function Sidebar({ selectedTrips, totalCost }) {
  return (
    <aside className="text-[#1A2B4A] p-6">
      <p className="mb-6">Total Cost: ${totalCost}</p>

      <div className="">
        {selectedTrips.map((trip, index) => (
          <div key={index} className="bg p-2 rounded">
            {trip.title} - ${trip.price}
          </div>
        ))}
      </div>
    </aside>
  );
}