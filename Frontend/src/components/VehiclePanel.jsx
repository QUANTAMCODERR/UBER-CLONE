import React from "react";

const VehiclePanel = (props) => {
  return (
    <div>
      <h5
        onClick={() => {
          props.setVehiclePanelOpen(false);
        }}
        className="p-3 text-center absolute top-0  w-[95%] text-2xl text-gray-400 "
      >
        <i className="ri-arrow-down-wide-fill"></i>
      </h5>
      <h3 className="text-2xl  border-b-2 pb-3  text-center font-semibold  mt-2 mb-5">Choose a Vehicle</h3>

      <div onClick={()=>{
        props.setConfirmRidePanel(true) 
        // props.setVehiclePanelOpen(false);
      }} className=" p-2 border-1 mb-3 active:border-2 rounded-xl flex items-center justify-between ">
        <img
          className="h-12 rounded-full  "
          src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=851/height=638/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82ZWU1MGMxYi0yMTc0LTRjOTctODNhMS1iZmQ0NTQ0Njg5ZDAucG5n"
          alt=""
        />

        <div className=" ">
          <h4 className="font-semibold   text-xl">
            Uber Go{" "}
            <span>
              <i className="ri-user-3-fill"></i> 4
            </span>
          </h4>
          <h5 className="font-semibold  text-lg">2 mins away</h5>
          <p className="font-medium  text-sm">Affordable, compact rides</p>
        </div>
        <h2 className="text-2xl font-semibold">₹193.20</h2>
      </div>

      <div onClick={()=>{
        props.setConfirmRidePanel(true) 
      }} className=" p-2  border-1 border-black mb-3 active:border-2  rounded-xl flex items-center justify-between ">
        <img
          className="h-12 rounded-full  "
          src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8yYzdmYTE5NC1jOTU0LTQ5YjItOWM2ZC1hM2I4NjAxMzcwZjUucG5n"
          alt=""
        />

        <div className=" ">
          <h4 className="font-semibold   text-xl">
            Moto{" "}
            <span>
              <i className="ri-user-3-fill"></i> 1
            </span>
          </h4>
          <h5 className="font-semibold  text-lg">2 mins away</h5>
          <p className="font-medium  text-sm">Affordable Motorcycle rides</p>
        </div>
        <h2 className="text-2xl font-semibold">₹63.20</h2>
      </div>

      <div onClick={()=>{
        props.setConfirmRidePanel(true) 
      }} className=" p-2  border-1 border-black  mb-2 active:border-2  rounded-xl flex items-center justify-between ">
        <img
          className="h-12 rounded-full  "
          src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8xZGRiOGM1Ni0wMjA0LTRjZTQtODFjZS01NmExMWEwN2ZlOTgucG5n"
          alt=""
        />

        <div className=" ">
          <h4 className="font-semibold   text-xl">
            Auto Go{" "}
            <span>
              <i className="ri-user-3-fill"></i> 3
            </span>
          </h4>
          <h5 className="font-semibold  text-lg">2 mins away</h5>
          <p className="font-medium  text-sm">Affordable, Auto rides</p>
        </div>
        <h2 className="text-2xl font-semibold">₹103.20</h2>
      </div>
    </div>
  );
};

export default VehiclePanel;
