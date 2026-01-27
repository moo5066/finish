import {ContactRound,House,Github,Rss} from "lucide-react";
export default function Navbar() {
    return(
        <nav className="flex justify-center w-full">
            <ul className="flex text-center justify-center space-x-5  p-4 bg-gray-400 hover:bg-gray-500 shadow-xl ">
                <li><House/></li>
                <li><Github/></li>
                <li><Rss/></li>
            
            </ul>
        </nav>
    )
}