import React, { createContext, useState, useContext, useEffect } from "react";

export const CaptainDataContext = createContext();

// Custom hook to use Captain context
export const useCaptain = () => {
  const context = useContext(CaptainDataContext);
  if (!context) {
    throw new Error("useCaptain must be used within a CaptainContextProvider");
  }
  return context;
};

// Context provider component
const CaptainContextProvider = ({ children }) => {
  const [captain, setCaptain] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load captain from localStorage on mount
  useEffect(() => {
    const savedCaptain = localStorage.getItem("captain");
    if (savedCaptain) {
      setCaptain(JSON.parse(savedCaptain));
    }
  }, []);

  // Update captain state and persist to localStorage
  const updateCaptain = (captainData) => {
    setCaptain(captainData);
    if (captainData) {
      localStorage.setItem("captain", JSON.stringify(captainData));
    } else {
      localStorage.removeItem("captain");
    }
  };

  const value = {
    captain,
    setCaptain: updateCaptain,
    isLoading,
    setIsLoading,
    error,
    setError,
  };

  return (
    <CaptainDataContext.Provider value={value}>
      {children}
    </CaptainDataContext.Provider>
  );
};

export default CaptainContextProvider;
