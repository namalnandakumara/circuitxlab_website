import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import Caroseul from '../CaroseulComponent/CaroseulComponent';
import { Link } from "react-router"
import { useState } from 'react';

function NavBar() {

  const [open, setOpen] = useState(false);


  return (
    <>

    <Navbar rounded className='shadow sticky top-0 z-50' >
      <NavbarBrand href="https://flowbite-react.com">
        <img src="/images/com_logo.png" className="mr-3 h-12 sm:h-24" alt="company Logo" />
        <span className="self-center whitespace-nowrap text-4xl font-semibold dark:text-white">CircuitXlab</span>
      </NavbarBrand>
      <div className="flex md:order-1">
        <Button>Contacts</Button>
        <NavbarToggle />
      </div>
      <NavbarCollapse className=" ">
      <Link to="/">
      <NavbarLink className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-red-600" >
          Home
        </NavbarLink>
      </Link>
      {/* <Link to="/Product">
      <NavbarLink className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl'>Product</NavbarLink>
      </Link> */}

<div className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link to="/Product">
        <div className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl cursor-pointer'>
          Service
        </div>
      </Link>

      {open && (
        <div className="absolute pt-2 bg-white shadow-lg rounded-md z-10 w-48">
          <Link to="/Product/pcb-design" className="block px-4 py-2 hover:bg-gray-200">PCB Design</Link>
          <Link to="/Product/iot" className="block px-4 py-2 hover:bg-gray-200">IoT</Link>
          <Link to="/Product/embedded-systems" className="block px-4 py-2 hover:bg-gray-200">Embedded Systems</Link>
          <Link to="/Product/solar-projects" className="block px-4 py-2 hover:bg-gray-200">Solar Project Design</Link>
        </div>
      )}
    </div>
       
      <Link to="/Services"> <NavbarLink className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl' >Products</NavbarLink></Link>
       
        <Link to="/CustomerSupport"><NavbarLink className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl' >Customer support</NavbarLink></Link>
        
        <Link to="/AboutUs"><NavbarLink className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl' href="#">About us</NavbarLink></Link>
        
        {/* <Button className='flex md:order-1 text-3xl' color="yellow" pill>
        contact
      </Button> */}

      {/* <div className="flex">
        <Button>Get started</Button>
        <NavbarToggle />
      </div> */}


      </NavbarCollapse>
    </Navbar>

   

    </>
  )
}

export default NavBar