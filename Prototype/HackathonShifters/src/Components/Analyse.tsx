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