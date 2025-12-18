import React, { useState } from "react";
import { useFetch } from "../hooks/useFetch";

export const DataContext = React.createContext();
const { Provider } = DataContext;

const DataContextProvider = ({ children }) => {
  const [endpoint, setEndpoint] = useState("/api/totals/"); // fetch totals on startup
  const value = useFetch(endpoint);

  const updateEndpoint = (newEndpoint) => setEndpoint(newEndpoint);

  return (
    <Provider value={{ ...value, updateEndpoint }}>
      {children}
    </Provider>
  );
};

export default DataContextProvider;

