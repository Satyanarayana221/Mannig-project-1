// import React, { useContext } from "react";
// import LineChart from "./LineChart";
// import PropTypes from "prop-types";
// import { DataContext } from "../../context/DataContext";

// const ChartContainer = ({ selectedLabel }) => {
//   const { data: dataset = [] } = useContext(DataContext);

//   const labels = Array.isArray(dataset) ? dataset.map((d) => d.timestamp) : [];
//   const values = Array.isArray(dataset) ? dataset.map((d) => d.amount) : [];

//   return (
//     <div>
//       <LineChart
//         chartLabels={labels}
//         chartValues={values}
//         label={selectedLabel}
//       />
//     </div>
//   );
// };

// ChartContainer.propTypes = {
//   selectedLabel: PropTypes.string.isRequired
// };

// export default ChartContainer;

import React, { useContext } from "react";
import LineChart from "./LineChart";
import PropTypes from "prop-types";
import { DataContext } from "../../context/DataContext";

const ChartContainer = ({ selectedLabel }) => {
  const { data: dataset = [] } = useContext(DataContext);

  const labels = Array.isArray(dataset) ? dataset.map(d => d.timestamp) : [];
  const values = Array.isArray(dataset) ? dataset.map(d => d.amount) : [];

  return (
    <div style={{display:'flex',flexDirection:'column',gap:12}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontWeight:700}}>{selectedLabel || 'No dataset selected'}</div>
        <div className="small">Showing {values.length} points</div>
      </div>

      <div style={{flex:1}}>
        {/* If you have a LineChart component it will render here */}
        <LineChart chartLabels={labels} chartValues={values} label={selectedLabel}/>
        {values.length === 0 && <div className="small" style={{marginTop:10}}>Choose a dataset to view the chart.</div>}
      </div>
    </div>
  );
};


ChartContainer.propTypes = {
  selectedLabel: PropTypes.string.isRequired
};


export default ChartContainer;
