import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx"
import Hero from "./components/Hero.jsx"
import Features from "./components/Features.jsx"


export default function App() {
  return(
    <div className="flex bg-gray-400 min-h-screen">
      <div className="bg-gray-400">
 <Sidebar/> 
 </div> 
 <div className="w-full m-2">
<Navbar />
<Hero />
<Features />
</div>
</div>   
  )
}