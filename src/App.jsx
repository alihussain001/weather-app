import Header from "./components/header";
import logo from "./assets/logo.svg"
import setting from "./assets/settings.svg"
import {Settings} from 'react-feather'
import { ChevronDown } from "react-feather";


function App(){
  return(
   <div className="min-h-screen bg-[#02012b] text-white p-6">
    <header className="flex justify-between items-center mb-8 mt-4">
      <div className="flex items-center space-x-1 mx-9">
        <img src={logo} alt="logo Image" height={60} width={60} className="animate-spin"/>
          <h1 className="font-bold text-3xl mx-1">WEATHER NOW</h1>
      </div>
      <button className="bg-[#25253f] flex flex-row justify-center items-center gap-2 px-4 py-2 rounded-md "><Settings width={15} height={15} />Units <ChevronDown width={15} height={15}/></button>
    </header>

    <main className="max-w-6xl mx-auto space-y-8">
      <h1 className="text-center text-5xl font-bold">How's the s looking today?</h1>
    </main>
   </div>
  );
};

export default App;