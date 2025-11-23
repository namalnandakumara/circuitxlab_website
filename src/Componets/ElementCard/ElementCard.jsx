import React from 'react';


function ElementCard(props) {
  return (
    // <div className="w-52 h-[100px] bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    //   <img  className="rounded-t-lg h-75 w-60"
    //     src="/images/c1.jpeg"
    //     alt="image 1"
    //     ></img>
      
    //   <div className="p-5">
    //     <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
    //       PCB design
    //     </h5>
       
    //   </div>
    // </div>

    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg p-6 bg-white">
  <img
    className="w-full h-48 object-cover rounded-xl "
    src={props.image}
    alt="Card Image"
  />
  <div className="mt-4">
    <h2 className="text-xl font-bold text-gray-800 mb-2">{props.categoryName}</h2>
    <p className="text-gray-600 mb-4"></p>
    <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg">
      Learn More
    </button>
  </div>
</div>


  );
}

export default ElementCard;
