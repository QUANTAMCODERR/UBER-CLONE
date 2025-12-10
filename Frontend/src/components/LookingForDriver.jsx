import React from 'react'

const LookingForDriver = (props) => {
  return (
    <div>
      <h5
        onClick={() => {
          props.setvehicleFound(false);
          props.setVehiclePanelOpen(false);

        }}
        className=" text-center absolute top-0  w-[95%] text-2xl text-gray-400 "
      >
        <i className="ri-arrow-down-wide-fill"></i>
      </h5>

      <h3 className="text-2xl font-bold border-b-2 pb-3 text-center  text-gray-800 mt-2">
        Looking for Driver..{" "}
      </h3>

      <div className=" flex justify-between items-center flex-col gap-5  ">
        <img
          className="mt-3 h-40"
          src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=851/height=638/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82ZWU1MGMxYi0yMTc0LTRjOTctODNhMS1iZmQ0NTQ0Njg5ZDAucG5n"
          alt=""
        />
        <div className="w-full mt-5">
          <div className="flex gap-5 p-3 border-b-1  text-xl items-center">
            <i className="ri-map-pin-2-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A </h3>
              <p className="text-base mt-1 text-gray-600 ">
                Kankariya Talab, Ahemdabad
              </p>
            </div>
          </div>

          <div className="flex gap-5 p-3 border-b-1  text-xl items-center">
           <i className="ri-map-pin-add-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A </h3>
              <p className="text-base mt-1 text-gray-600 ">
                Kankariya Talab, Ahemdabad
              </p>
            </div>
          </div>

          <div className="flex gap-5 p-3 border-b-1  text-xl items-center">
            <i className="ri-money-rupee-circle-line"></i>
            <div>
              <h3 className="text-lg font-medium">₹193.20  </h3>
              <p className="text-base mt-1 text-gray-600 ">
                Cash, Online(UPI) 
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LookingForDriver
