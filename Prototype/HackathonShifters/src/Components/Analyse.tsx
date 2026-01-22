import {Article, Article2, Article3} from "./Article";
import {Note, Stat1, Stat2, Stat3, Stat4, Stat5} from "./Stats";
import search from '../../public/assets/search bar.png'
import exit from '../../public/assets/exit.png'

function Analyse() {

    // Ville à récupérer dans la DB 
    const city = document.getElementById("city")

    return(
        <div className="A-page">
            <div className="header">

                <div className="exit">
                    <img src={exit} alt="" className="exitBtn"/>
                </div>

                <div className="analyse">
                    <span>Analyse</span>
                </div>

                <div className="search">
                    <img src={search} alt="" className="searchBar"/>
                    <input 
                    type="text" 
                    placeholder="Tapez ici..."
                    className="absolute top-[6.7%] left-[49%] w-[20%] -translate-x-1/2 -translate-y-1/2 p-[10px] rounded-[5px] border-none focus:outline-none"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          console.log('Touche Entrée appuyée !');
                        }
                      }}
                    />
                    {/* Pour recherche la ville  */}
                    <div className="absolute top-[4%] left-[62%] w-[3.1%] h-[5%] cursor-pointer"></div>
                </div>

            </div>

            <div className="city">
                <output name="city" id="city">Ville</output>
            </div>

            <div className="infos">

                <div className="articles">

                    <Article/>
                    <Article2/>
                    <Article3/>

                </div>

                <div className="resume">

                    {/* stats dynamiques */}
                    <Note/>
                    <Stat4/>
                    <Stat5/>
                    <Stat1/>

                    {/* stats statiques */}
                    <Stat2/>
                    <Stat3/>
                    
                    

                </div>

            </div>
        </div>
    );
}

export default Analyse;
