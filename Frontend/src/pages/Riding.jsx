import React from "react";
import {Link} from 'react-router-dom'

const Riding = () => {
  return (
    <div className="h-screen">
      <img
        className="w-24 absolute top-2 left-3"
        src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
        alt="Uber"
      />
      <Link to="/home" className="fixed right-2 top-2 h-10 w-10 bg-white flex items-center justify-center rounded-full">
        <i className="text-2xl font-bold ri-home-3-line"></i>
      </Link>
      <div className="h-1/2">
        <img
          className="h-full w-full object-cover"
          src="https://miro.medium.com/v2/resize:fit:1100/format:webp/0*gwMx05pqII5hbfmX.gif"
          alt=""
        />
      </div>
      <div className="h-1/2 p-2">
        <div className="flex items-center justify-between">
          <img
            className="mt-2 h-25"
            src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=851/height=638/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82ZWU1MGMxYi0yMTc0LTRjOTctODNhMS1iZmQ0NTQ0Njg5ZDAucG5n"
            alt=""
          />
          <div className="text-right ">
            <h2 className="text-xl font-medium text-gray-700 ">Tushar</h2>
            <h4 className="text-xl font-semibold -mt-1 -mb-1">MH34 AZ 5963</h4>
            <p className="text-sm text-gray-600">Mercedece</p>
            <p className="text-sm text-gray-600">
              9.5<i className="ml-1 ri-star-s-fill"></i>
            </p>
          </div>
        </div>
        <div className=" flex justify-between items-center flex-col gap-5  ">
          <div className="w-full mt-5">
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
                <h3 className="text-lg font-medium">₹193.20 </h3>
                <p className="text-base mt-1 text-gray-600 ">
                  Cash, Online(UPI)
                </p>
              </div>
            </div>
          </div>
        </div>
        <button className="w-full mt-17 bg-blue-600 px-2 py-3 rounded-md text-white font-bold text-xl">
          Make a Payment
        </button>
      </div>
    </div>
  );
};

export default Riding;
