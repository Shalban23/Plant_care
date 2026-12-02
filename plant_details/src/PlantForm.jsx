import { useEffect, useState } from 'react'
import { plantContext } from './PlantContext'
import Navbar from './Navbar'
import './App.css'


function PlantForm() {


    const [plant_list, Setplant_list] = useState([])

    const [plant_name, Setplant_name] = useState("")

    const [plant_type, Setplant_type] = useState("")

    const [watering_frequency, Setwatering_frequency] = useState("")

    const [isLoaded,setIsLoaded]=useState(false)

    const [showitems,setshowitems]=useState(false)

    // const [isSave,setisSave]=useState(false)

    // const [waterhistory,setwaterhistory]=useState("")



    const [waterHistory, setWaterHistory] = useState([])
    const [showHistory, setShowHistory] = useState(false)



    useEffect(()=>{
        const getitems=localStorage.getItem("plants")

        if(getitems){

            Setplant_list(JSON.parse(getitems))
        }
        const getHistory = localStorage.getItem("waterHistory")
        if (getHistory) setWaterHistory(JSON.parse(getHistory))

        setIsLoaded(true)
    },[])

    //   const target =useRef(plant_name)

    useEffect(() => {

        console.log("reload");
        console.log(plant_list);
        if(isLoaded){
            
        localStorage.setItem("plants",JSON.stringify(plant_list))
          localStorage.setItem("waterHistory", JSON.stringify(waterHistory))
       
        }
        // localStorage.setItem("plants",JSON.stringify(plant_list))
      


    }, [plant_list,isLoaded,waterHistory])




    useEffect(()=>{
        console.log(showitems)
    },[showitems])



    const additem = () => {
        const items = {
            name: plant_name,
            type: plant_type,
            frequency: watering_frequency,
            isWatered:false
        }
        if (plant_name.length == 0 || plant_type == 0 || watering_frequency == 0) {
            alert("Enter details to Add Plant")
        }
        else {
            Setplant_list([...plant_list, items])
            Setplant_name("")
            Setplant_type("")
            Setwatering_frequency("")
        }


    }


    const markWatered = (index) => {
    const plant = plant_list[index]

    if (plant.isWatered) 
        return 

    Setplant_list(plant_list.map((p, i) =>
        i === index ? { ...p, isWatered: true } : p
    ))

     setWaterHistory([...waterHistory,{ plant: plant.name, time: new Date().toLocaleString() }])
    }

    // const markWatered =(index)=>{
    //     Setplant_list(plant_list.map((plant,i)=>i === index ? { ...plant, isWatered: true } : plant))

    // }

    
  


  

    return (

        <>

        <plantContext.Provider value={{ plant_list }}>
                    <Navbar />
                </plantContext.Provider>

            <div className='box'>

                <div className='inputbox'>

                    <input  type="text" placeholder='Enter plant Name' className='inpt' value={plant_name} onChange={(val) => Setplant_name(val.target.value)} />
                    
                    <input type="text" placeholder='Enter plant Type' className='inpt' value={plant_type} onChange={(val) => Setplant_type(val.target.value)} />
                    
                    <input type="text" placeholder='Enter water Frequency' className='inpt' value={watering_frequency} onChange={(val) => Setwatering_frequency(val.target.value)} />

                    <button className='btn1' onClick={() => additem()}>Add New Plant</button>

                    <button className='btn1'onClick={()=>setshowitems(true)} >View All Add Plants</button>

                    <button className='btn1' onClick={() => setShowHistory(!showHistory)}>View Watering History</button>
                </div>

                {/* <plantContext.Provider value={{lang,newlang}}> */}

                

                
{showitems?

  <div className='insidebox'>

   

                {plant_list.map((num, index) => (

                    <div key={index} className="plant-item">
                        <div className='edit'>Plant Name: {num.name}</div>
                        <div className='edit'>Plant type: {num.type}</div>
                        <div className='edit'>Frequency: {num.frequency}</div>
                        {/* <button onClick={()=>setiswatered(true)}>{!iswatered? "Mark plant as watered":"watered"}</button> */}
                        <button onClick={()=>markWatered(index)}>{num.isWatered ? " watered":"Mark plant as watered"}</button>
                    </div>
                ))}

                </div>:""}

                {/* <div className='insidebox'>

                {plant_list.map((num, index) => (

                    <div key={index} className="plant-item">
                        <div className='edit'>Plant Name: {num.name}</div>
                        <div className='edit'>Plant type: {num.type}</div>
                        <div className='edit'>Frequency: {num.frequency}</div>
                        <button>Mark plant as watered</button>
                    </div>
                ))}

                


                

                </div> */}

                {showHistory ? (
                    <div className='insidebox2'>
                        <h3 className='heading'>Watering History</h3>
                        {waterHistory.length === 0
                            ? <p className='para'>No history yet.</p>
                            : waterHistory.map((entry, i) => (
                                <div key={i} className="plant-item">
                                    <span className='mark'>{entry.plant}</span> — {entry.time}
                                </div>
                            ))
                        }
                    </div>
                ) : ""}


            </div>
        </>
    )
}

export default PlantForm