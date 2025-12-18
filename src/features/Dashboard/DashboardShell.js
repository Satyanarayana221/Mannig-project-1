// import React, { useState, useContext } from "react";
// import Aside from "../../common/components/Aside";
// import ChartContainer from "./ChartContainer";
// import Layout from "../../common/components/Layout";
// import Main from "../../common/components/Main";
// import SummaryContainer from "./SummaryContainer";
// import Select from "../../common/components/Select";
// import { DataContext } from "../../context/DataContext";

// const DashboardShell = () => {
//   const [selectedLabel, setSelectedLabel] = useState("");
//   const { updateEndpoint } = useContext(DataContext);

//   const handleSelectChange = (event) => {
//     const label = event.target.selectedOptions[0]?.label || "";
//     setSelectedLabel(label);
//     updateEndpoint(event.target.value);
//   };

//   const optionsForSelect = [
//     { label: "Sales", value: "/api/sales/" },
//     { label: "Subscriptions", value: "/api/subscriptions/" }
//   ];

//   return (
//     <Layout>
//       <Aside>
//         <h2># Polly dashboard</h2>
//         <Select
//           label="Please, select a chart"
//           handleChange={handleSelectChange}
//           id="select-chart"
//           options={optionsForSelect}
//         />
//       </Aside>

//       <Main>
//         <h1>
//           Welcome, <span className="bold">learner!</span>
//         </h1>

//         <SummaryContainer />
//         <ChartContainer selectedLabel={selectedLabel} />
//       </Main>
//     </Layout>
//   );
// };

// export default DashboardShell;

import React, { useState, useContext } from "react";
import Aside from "../../common/components/Aside";
import ChartContainer from "./ChartContainer";
import Layout from "../../common/components/Layout";
import Main from "../../common/components/Main";
import SummaryContainer from "./SummaryContainer";
import Select from "../../common/components/Select";
import { DataContext } from "../../context/DataContext";

const DashboardShell = () => {
  const [selectedLabel, setSelectedLabel] = useState("");
  const { updateEndpoint } = useContext(DataContext);

  const handleSelectChange = (e) => {
    const label = e.target.selectedOptions[0]?.label ?? "";
    setSelectedLabel(label);
    updateEndpoint(e.target.value);
  };

  const optionsForSelect = [
    { label: "Sales", value: "/api/sales/" },
    { label: "Subscriptions", value: "/api/subscriptions/" }
  ];

  return (
    <Layout>
      <Aside>
        <div className="app-header">
          <div className="logo">P</div>
          <div>
            <div style={{fontSize:14, color:'var(--muted)'}}>Polly</div>
            <div style={{fontWeight:700}}>Dashboard</div>
          </div>
        </div>

        <div style={{marginTop:18}}>
          <Select
            label="Choose dataset"
            id="select-chart"
            handleChange={handleSelectChange}
            options={optionsForSelect}
          />
        </div>

        <div style={{marginTop:12}}>
          <button className="btn" onClick={() => updateEndpoint("/api/totals/")}>Refresh Totals</button>
        </div>
      </Aside>

      <Main>
        <div className="row">
          <div>
            <h1 style={{margin:0}}>Welcome, <span className="bold">learner!</span></h1>
            <div className="small">Interactive charts & mock data</div>
          </div>
          <div className="small">Last updated: <strong>{new Date().toLocaleTimeString()}</strong></div>
        </div>

        <div className="summary-row">
          <SummaryContainer />
        </div>

        <div className="chart-area">
          <ChartContainer selectedLabel={selectedLabel} />
        </div>
      </Main>
    </Layout>
  );
};

export default DashboardShell;
