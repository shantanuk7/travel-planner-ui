import Logo from "./Logo";
import PlannedDestinationsStats from "./PlannedDestinationsStat";

export default function Header({numberOfDestinations}){
    return <header className="flex bg-[#1A2B4A] text-mist-100 justify-between min-h-12 items-center px-5">
        <Logo/>
        <PlannedDestinationsStats numberOfDestinations={numberOfDestinations}/>
    </header>
}