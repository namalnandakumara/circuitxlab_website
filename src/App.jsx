import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './Componets/NavBar/NavBar'
import Caroseul from './Componets/CaroseulComponent/CaroseulComponent'
import ElementCard from './Componets/ElementCard/ElementCard'
import { ChevronRight } from 'lucide-react'
import FooterComponent from './Componets/FooterComponent/FooterComponent'
import { Button } from "flowbite-react";


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>




      <NavBar />


      <div className=''>
        <Caroseul />
      </div>
      {/* 
      <div className='h-[200px] w-full '>

        <p className="text-6xl text-center m-10">Why choose circuitXlab?</p>

        <p className='text-center'>
          At CircuitXlab, we deliver trusted PCB design, IoT solutions, and embedded system services with quality and care. Our expert team ensures every project is handled with precision, innovation, and full commitment to your success. We focus on building reliable, secure, and scalable products. Trust CircuitXlab to transform your ideas into powerful, real-world solutions.
        </p>


      </div>




      <div className='h-[500px] w-full mt-30 md:mt-20  '>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-10 justify-center '>
          <ElementCard categoryName="PCB design" url="#PCBdesign " image="/images/pcb logo.png" />

          <ElementCard categoryName="Simulation design" url="#PCBdesign" image="/images/simulation logo.png" />
          <ElementCard categoryName="IOT projects" url="#PCBdesign" image="/images/iot logo.png" />

          <ElementCard categoryName="off-grid solar design" url="#PCBdesign" image="/images/grid logo.png" />

        </div>
        <ChevronRight />

      </div>

      <div className='w-full h-60 bg-amber-200 '>
        <h3 className='text-5xl text-center mt-2 p-5'>CircuitXlab</h3>
        <p className='text-center text-2xl'> Engineering Smart Solutions, Powering The Future</p>
        <div className="flex justify-center items-center mt-5">
          <Button color="green">contact</Button>
        </div>
      </div> */}

      {/* Why Choose Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl md:text-6xl font-semibold mb-6">Why choose circuitXlab?</h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          At CircuitXlab, we deliver trusted PCB design, IoT solutions, and embedded system services with quality and care. Our expert team ensures every project is handled with precision, innovation, and full commitment to your success. We focus on building reliable, secure, and scalable products. Trust CircuitXlab to transform your ideas into powerful, real-world solutions.
        </p>
      </section>

      {/* Services Cards */}
      <section className="max-w-7xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-items-center">
        <ElementCard categoryName="PCB design" url="#PCBdesign" image="/images/pcb logo.png" />
        <ElementCard categoryName="Simulation design" url="#PCBdesign" image="/images/simulation logo.png" />
        <ElementCard categoryName="IOT projects" url="#PCBdesign" image="/images/iot logo.png" />
        <ElementCard categoryName="Off-grid solar design" url="#PCBdesign" image="/images/grid logo.png" />
      </section>

     

      {/* Contact Call-to-Action Section */}
      <section className="bg-amber-300 py-12 text-center">
        <h3 className="text-4xl md:text-5xl font-bold mb-2">CircuitXlab</h3>
        <p className="text-xl md:text-2xl mb-6">Engineering Smart Solutions, Powering The Future</p>
        <div className="flex justify-center">
          <Button color="green" size="lg">Contact</Button>
        </div>
      </section>

      {/* <div className=' '>
        <FooterComponent />
      </div> */}

      {/* Footer */}
      <footer>
        <FooterComponent />
      </footer>




    </>






  )
}

export default App
