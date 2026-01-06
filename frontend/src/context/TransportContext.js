import { createContext, useState } from "react";

export const TransportContext = createContext();

export function TransportProvider({ children }) {
  const [transportType, setTransportType] = useState(null);

  return (
    <TransportContext.Provider value={{ transportType, setTransportType }}>
      {children}
    </TransportContext.Provider>
  );
}
