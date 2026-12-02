import {createContext, } from 'react'

export const plantContext=createContext()

// export function PlantContext({children}) {

//     const [PlantList_item,SetPlantList_item]=useState([])
//     const[water_his,Setwater_his]=useState([])

//     console.log(PlantList_item);
    



//   return (
//     <>
//         <plantContext.Provider value={{PlantList_item,SetPlantList_item,water_his,Setwater_his}}>
//             {children}
//         </plantContext.Provider>

//     </>
//   )
// }

// export default PlantContext