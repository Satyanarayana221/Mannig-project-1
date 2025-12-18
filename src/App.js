import "./mocks/server"; // MUST be first import to start Mirage
import React from "react";
import DataContextProvider from "./context/DataContext";
import DashboardShell from "./features/Dashboard/DashboardShell";

const App = () => {
  return (
    <DataContextProvider>
      <DashboardShell />
    </DataContextProvider>
  );
};

export default App;
