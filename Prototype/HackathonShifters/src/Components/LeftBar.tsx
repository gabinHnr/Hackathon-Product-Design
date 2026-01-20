import BG from "../../public/LeftTab/FondBarLeft.png";
import Book from "../../public/LeftTab/Book.png";
import Calendar from "../../public/LeftTab/Calendar.png";
import Icon from "../../public/LeftTab/Icon.png";
import MapPin from "../../public/LeftTab/Map pin.png";
import PerperClip from "../../public/LeftTab/Paperclip.png";
import Sliders from "../../public/LeftTab/Sliders.png";
import User from "../../public/LeftTab/Users.png";

function LeftBar() {
    return (
      <div className="relative w-fit h-fit">
  
        {/* Image de fond */}
        <img
          src={BG}
          alt="Fond Barre Left"
          className="absolute top-0 left-0 z-0"
        />
  

        <div className="relative z-10 flex flex-col gap-[55px] p-6 ml-[30%]">
  
          {/* Bloc 1 */}
          <div className="flex flex-col items-center mt-[60%]">
          <img src={MapPin} alt="Map Pin" className="w-10" />
            <span className="text-white text-sm mt-1">Map</span>
          </div>

  
          {/* Bloc 2 */}
          <div className="flex flex-col items-center">
            <img src={Sliders} alt="Sliders" className="w-10" />
            <span className="text-white text-sm mt-1">Analyse</span>
          </div>

  
          {/* Bloc 3 */}
          <div className="flex flex-col items-center">
            <img src={Book} alt="Book" className="w-10" />
            <span className="text-white text-sm mt-1">Data</span>
            <span className="text-white text-sm mt-1">Index</span>
          </div>

  
          {/* Bloc 4 */}
          <div className="flex flex-col items-center">
            <img src={PerperClip} alt="Paperclip" className="w-10" />
            <span className="text-white text-sm mt-1">Article</span>
          </div>

  
          {/* Bloc 5 */}
          <div className="flex flex-col items-center">
            <img src={Calendar} alt="Calendar" className="w-10" />
            <span className="text-white text-sm mt-1">Agenda</span>
          </div>


  
          {/* Bloc 6 */}
          <div className="flex flex-col items-center">
            <img src={User} alt="Users" className="w-10" />
            <span className="text-white text-sm mt-1">Rejoindre</span>
          </div>
  
          {/* Bloc 7 */}
          <div className="flex flex-col items-center mt-[80%]">
            <img src={Icon} alt="Icon" className="w-10" />
          </div>
  
        </div>
      </div>
    );
  }
  

export default LeftBar;
