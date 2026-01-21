import note from '../../public/assets/papaya/100.png'
import statName1 from '../../public/assets/papaya/Component 10.png'
import statName2 from '../../public/assets/papaya/Component 7-1.png'
import statName3 from '../../public/assets/papaya/Component 7.png'
import statName4 from '../../public/assets/papaya/Component 8.png'
import statName5 from '../../public/assets/papaya/Component 9.png'

function Note() {

    // Note générale de la ville
    const Note = document.getElementById("output0")

    return (
        <div className='Stat' id='Note'>
            <img src={note} alt="" className='stats'/>
            <output name='output0' id='output0' className='output'>0</output>
        </div>
    )
}

function Stat1() {

    // stat sur les espaces verts
    const stat1 = document.getElementById("output1")

    return (
        <div className='Stat'>
            <img src={statName1} alt="" className='stats'/>
            <output name='output1' id='output1' className='output'>0</output>
        </div>
    )
}

function Stat2() {

    // stat sur la consomation énergétique
    const stat2 = document.getElementById("output2")

    return (
        <div className='Stat'>
            <img src={statName2} alt="" className='stats'/>
            <output name='output2' id='output2' className='output'>0</output>
        </div>
    )
}

function Stat3() {

    // stat sur les émissions de CO2
    const stat3 = document.getElementById("output3")

    return (
        <div className='Stat'>
            <img src={statName3} alt="" className='stats'/>
            <output name='output3' id='output3' className='output'>0</output>
        </div>
    )
}

function Stat4() {

    //stat sur les vélos et les pistes cyclabes
    const stat4 = document.getElementById("output4")

    return (
        <div className='Stat'>
            <img src={statName4} alt="" className='stats'/>
            <output name='output4' id='output4' className='output'>0</output>
        </div>
    )
}

function Stat5() {

    // stat sur la qualité de l'air
    const stat5 = document.getElementById("output5")

    return (
        <div className='Stat'>
            <img src={statName5} alt="" className='stats'/>
            <output name='output5' id='output5' className='output'>0</output>
        </div>
    )
}

export {Note, Stat1,Stat2,Stat3,Stat4,Stat5}