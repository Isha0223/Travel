import { createContext, useContext, useState } from "react";

const PlacesContext = createContext();

export function PlacesProvider({ children }) {
  const [places, setPlaces] = useState([]);

  const addPlace = (name) => {
    if (!name.trim()) return;
    setPlaces(prev => [
      ...prev,
      { id: Date.now(), name }
    ]);
  };

  const deletePlace = (id) => {
    setPlaces(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PlacesContext.Provider value={{ places, addPlace, deletePlace }}>
      {children}
    </PlacesContext.Provider>
  );
}

export const usePlaces = () => useContext(PlacesContext);
