import './App.css'
import './Analyse.css'
import './Article.css'

import SearchBarImg from "../public/search bar.png";
import MapFond from "../public/image 6.png";

import LeftBar from "./Components/LeftBar";
import Analyse from "./Components/Analyse";

function App() {
  return (
    <div 
      className="relative h-screen w-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${MapFond})` }}
    >
      <Analyse/>
      <div className="flex flex-row ">
        <div className="absolute left-0 top-0 mt-[4%] ml-[1%]">
          <LeftBar/>
          
        </div>
        <div className="flex justify-center items-center h-full">
          <img
          src={SearchBarImg}
          alt="Barre de recherche"
          className="w-80 ml-[100%] mt-[3%] drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );  
}

export default App;