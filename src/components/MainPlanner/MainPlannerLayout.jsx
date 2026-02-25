import TripCard from "./TripCard";

export default function MainPlannerLayout({ trips, addTrip }){
    return (
        <div className="flex-1 h-full p-10">
            <div className="h-full grid grid-cols-3 gap-6"> 
                {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} addTrip={addTrip} />
                ))}
            </div>
        </div>
    )
}