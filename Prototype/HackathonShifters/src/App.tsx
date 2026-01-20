import './App.css'

import SearchBarImg from "../public/search bar.png";
import MapFond from "../public/image 6.png";


function App() {
  return (
    <div 
      className="h-screen w-screen bg-cover bg-center bg-no-repeat overflow-hidden flex flex-col items-center"
      style={{ backgroundImage: `url(${MapFond})` }}
    >
      {/* L'image du haut (barre de recherche) */}
      <img 
        src={SearchBarImg} 
        alt="Barre de recherche" 
        className="w-1/2 max-w-lg mt-8 drop-shadow-lg" 
      />
    </div>
  );  
}

export default App;