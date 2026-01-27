import {Menu} from "lucide-react";
import { useState } from "react";
export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    return(
        <aside>

            <div className={`border border-r border-gray-300  flex flex-col  min-h-screen  ${isOpen ? "p-10" : "p-2"}  `}> 
                    <div className="flex justify-end mb-8">
                <Menu onClick={()=>setIsOpen(!isOpen)} className={`${isOpen ? "" : "text-black"}`}/>
                </div>
                <div className={` ${!isOpen && "hidden"}`}>
 <div className={`text-left space-y-6 text-gray-600`}>
    <div className="text-xl text-gray-300">
   <p>Client</p> 
   </div>
   <p> Logo</p>
   <p>  Installtion</p>
  <p>  Support</p>
   <p> Documentation  </p>
  <p>  Blog</p>
  <p>  Pricing</p>
<p>  Helping</p>
 </div>

 <div className="mt-8 text-left space-y-6 ">
    <p className="text-gray-300 text-xl ">Get Starting</p>

    <div className="space-y-6">
    <p>Editor</p>
    <p>Completlty</p>
    <p>Upgrade guide</p>
    <p>Colors</p>
    </div>
 </div>

 <div className="mt-7 text-left space-y-6 ">
    <p className="text-gray-300 text-xl ">Company</p>

<div className="space-y-6">
<p>About</p>
<p>Blog</p>
<p>Jobs</p>
<p>Press</p>
</div>
</div>
 </div>
 </div>

        </aside>
    )
}