// import React from 'react'
import { plantContext } from './PlantContext'
import { useContext } from 'react'
import './App.css'


function Navbar() {

   

    const {plant_list}=useContext(plantContext)

    let count=plant_list.length


  return (
    <div>
      <nav className='navbar'>
        <span className='highlite'>Plant Care</span>
        <span><h2 className='totalcount'>Total Plants: {count}</h2></span>
      </nav>
      

        

    </div>
  )
}

export default Navbar