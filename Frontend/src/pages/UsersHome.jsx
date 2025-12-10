import React, { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmedRide from "../components/ConfirmedRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);

  const panelRef = useRef(null);
  const vehiclePanelOpenref = useRef(null);
  const panelCloseRef = useRef(null);
  const confirmRidePanelref = useRef(null);
  const vehicleFoundRef = useRef(null);
  const WaitingForDriverPanelRef = useRef(null);

  const [vehiclePanelOpen, setVehiclePanelOpen] = useState(false);
  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const [vehicleFound, setvehicleFound] = useState(false);
  const [WaitingForDriverPanel, setWaitingForDriverPanel] = useState(false);
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("form submitted");
  };

  useGSAP(() => {
    if (panelOpen) {
      // document.body.style.overflow = "hidden";
      gsap.to(panelRef.current, {
        height: "75%",
        duration: 0.5,
        ease: "power2.out",
        padding: 10,
        opacity: 1,
      });
      gsap.to(panelCloseRef.current, {
        opacity: 1,
      });
    } else {
      gsap.to(panelRef.current, {
        height: 0,
        duration: 0.5,
        ease: "power2.in",
        padding: 0,
        opacity: 0,
      });
      gsap.to(panelCloseRef.current, {
        opacity: 0,
      });
    }
  }, [panelOpen]);

  useGSAP(() => {
    if (vehiclePanelOpen) {
      gsap.to(vehiclePanelOpenref.current, {
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    } else {
      gsap.to(vehiclePanelOpenref.current, {
        y: "100%",
        duration: 0.5,
        ease: "power2.in",
      });
    }
  }, [vehiclePanelOpen]);

  useGSAP(() => {
    if (confirmRidePanel) {
      gsap.to(confirmRidePanelref.current, {
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    } else {
      gsap.to(confirmRidePanelref.current, {
        y: "100%",
        duration: 0.5,
        ease: "power2.in",
      });
    }
  }, [confirmRidePanel]);

  useGSAP(() => {
    if (vehicleFound) {
      gsap.to(vehicleFoundRef.current, {
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    } else {
      gsap.to(vehicleFoundRef.current, {
        y: "100%",
        duration: 0.5,
        ease: "power2.in",
      });
    }
  }, [vehicleFound]);

  useGSAP(() => {
    if (WaitingForDriverPanel) {
      gsap.to(WaitingForDriverPanelRef.current, {
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    } else {
      gsap.to(WaitingForDriverPanelRef.current, {
        y: "100%",
        duration: 0.5,
        ease: "power2.in",
      });
    }
  }, [WaitingForDriverPanel]);

  return (
    <div className="h-screen overflow-hidden relative">
      <img
        className="w-24 absolute top-2 left-3"
        src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
        alt="Uber"      />

      <div className="h-screen w-screen">
        <img
          className="h-screen w-screen object-cover"
          src="https://miro.medium.com/v2/resize:fit:1100/format:webp/0*gwMx05pqII5hbfmX.gif"
          alt=""
        />
      </div>

      <div className="h-screen flex flex-col justify-end absolute bottom-0 w-full">
        <div className="h-[25%] relative bg-white p-5">
          <h5
            ref={panelCloseRef}
            onClick={() => {
              setPanelOpen(false);
            }}
            className="absolute opacity-0 top-0 right-2  text-3xl"
          >
            <i className="ri-arrow-down-wide-line"></i>
          </h5>
          <h4 className="text-3xl mb-5 font-bold">Find a trip</h4>

          <form onSubmit={submitHandler}>
            <input
              onClick={() => setPanelOpen(true)}
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="bg-[#eee] px-8 py-2 text-lg rounded-lg w-full mt-2"
              type="text"
              placeholder="Add a pick-up location"
            />
            <input
              onClick={() => setPanelOpen(true)}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="bg-[#eee] px-8 py-2 text-lg rounded-lg w-full mt-2"
              type="text"
              placeholder="Enter your destination"
            />
          </form>
        </div>

        {/* Animated Panel */}
        <div ref={panelRef} className="h-[0%] bg-white ">
          <LocationSearchPanel
            setPanelOpen={setPanelOpen}
            setVehiclePanelOpen={setVehiclePanelOpen}
          />
        </div>
      </div>

      <div
        ref={vehiclePanelOpenref}
        className="fixed w-screen bottom-0 translate-y-full px-3 py-8 bg-white z-10 bottom-0  "
      >
        <VehiclePanel
          setConfirmRidePanel={setConfirmRidePanel}
          setVehiclePanelOpen={setVehiclePanelOpen}
        />
      </div>

      <div
        ref={confirmRidePanelref}
        className="fixed w-screen bottom-0 translate-y-full px-3 py-8 bg-white z-10 bottom-0  "
      >
        <ConfirmedRide
          setConfirmRidePanel={setConfirmRidePanel}
          setvehicleFound={setvehicleFound}
        />
      </div>

      <div
        ref={vehicleFoundRef}
        className="fixed w-screen bottom-0 translate-y-full px-3 py-8 bg-white z-10 bottom-0  "
      >
        <LookingForDriver
          setvehicleFound={setvehicleFound}
          setVehiclePanelOpen={setVehiclePanelOpen}
        />
      </div>

      <div
        ref={WaitingForDriverPanelRef}
        className="fixed w-screen bottom-0 px-3 py-8 bg-white z-10 bottom-0  "
      >
        <WaitingForDriver setWaitingForDriverPanel={WaitingForDriverPanel} />
      </div>
    </div>
  );
};

export default Home;
