import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header';
import MainPlannerLayout from './components/MainPlanner/MainPlannerLayout';
import SidebarLayout from './components/Sidebar/SidebarLayout';

function App() {
  const [selectedTrips, setSelectedTrips] = useState([]);

  const addTrip = (trip) => {
    setSelectedTrips((prev) => [...prev, trip]);
  };

  const tripsData = [
    { id: 1, title: "Paris", price: 1200, image: "https://picsum.photos/400?1" },
    { id: 2, title: "Tokyo", price: 1800, image: "https://picsum.photos/400?2" },
    { id: 3, title: "New York", price: 1500, image: "https://picsum.photos/400?3" },
    { id: 4, title: "Bali", price: 900, image: "https://picsum.photos/400?4" },
    { id: 5, title: "Rome", price: 1100, image: "https://picsum.photos/400?5" }
  ];
  
  const totalCost = selectedTrips.reduce((acc, trip) => acc + trip.price, 0);

  return (
    <main className='flex flex-col h-screen'>
      <Header numberOfDestinations={selectedTrips.length}/>
      <div className='flex flex-1'>
        <SidebarLayout selectedTrips={selectedTrips} totalCost={totalCost}/>
        <MainPlannerLayout trips={tripsData} addTrip={addTrip}/>
      </div>
    </main>
  )
}

export default App