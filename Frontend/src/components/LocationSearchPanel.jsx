import React from 'react'

const LocationSearchPanel = (props) => {
  console.log(props)

  // sample array for location
  const locations = [
    '24B, Near Bus Stand , Tushar Juicy Fruits, Mul, Chandrapur 441224.',
    "89Z, Near Railway Station , Gujjanwar Juicy Fruits, Mul, Chandrapur 441224.",
    "211A, Near Railway Station , Center Fruits, Wani, Chandrapur 441245.",
    "29D, Near Rest House, Gujjanwar Fruits, Sindewahi, Chandrapur 441454.",
  ]
  return (
    <div>

      {
        locations.map(function(elem, id){
          return       <div key={id} onClick={()=>{
            props.setVehiclePanelOpen(true)
            props.setPanelOpen(false)
          }} className='flex border-2 p-3 rounded-lg   active:border-black border-gray-100 justify-start items-center  gap-3 my-4 '>
        <h2 className='bg-[#eee] px-3  py-2  text-xl  rounded-full '><i className="ri-map-pin-2-fill"></i></h2>
          <h4 className='font-medium'>{elem}</h4>
      </div>
        })
      }
    </div>
  )
}

export default LocationSearchPanel
