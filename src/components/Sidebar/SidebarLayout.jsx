import Sidebar from "./Sidebar";
import SidebarHeading from "./SidebarHeading";

export default function SidebarLayout({selectedTrips, totalCost}){
    return <div className="w-96 bg-[#F5EFE0] h-full p-2">
        <SidebarHeading/>
        <Sidebar selectedTrips={selectedTrips} totalCost={totalCost}/>
    </div>
}