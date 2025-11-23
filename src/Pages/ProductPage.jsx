import React from 'react'
import NavBar from '../Componets/NavBar/NavBar'
import ElementCard from '../Componets/ElementCard/ElementCard'
import { ChevronRight } from 'lucide-react'


function ProductPage() {
  return (
    <>
     <NavBar/>

    
     
     <div className='h-[500px] w-full mt-30 md:mt-20 '>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-10 justify-center '>
        <ElementCard categoryName = "PCB design" url = "#PCBdesign " image = "/images/pcb logo.png" />

        <ElementCard categoryName = "Simulation design" url = "#PCBdesign" image = "/images/simulation logo.png"/>
        <ElementCard categoryName = "IOT projects" url = "#PCBdesign" image = "/images/iot logo.png"/>

        <ElementCard categoryName = "off-grid solar design" url = "#PCBdesign"image = "/images/grid logo.png"/>
        
        </div>
        <ChevronRight />
      
      </div>


    </>
   
  )
}

export default ProductPage