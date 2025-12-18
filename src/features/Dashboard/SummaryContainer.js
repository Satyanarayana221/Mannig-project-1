// import React, { useContext } from "react";
// import { DataContext } from "../../context/DataContext";

// const SummaryContainer = () => {
//   const { data: totals = {}, loading, error } = useContext(DataContext);

//   const { salesTotal = 0, subscriptionsTotal = 0 } = totals;

//   if (loading) return <div>Loading totals...</div>;
//   if (error) return <div>Could not load totals: {error}</div>;

//   return (
//     <div className="summary flex flex-row">
//       <div className="card bg-indigo">
//         <p>CellFast sales</p>
//         <p>$ {salesTotal}</p>
//       </div>

//       <div className="card bg-blue">
//         <p>CellNow subscriptions</p>
//         <p>$ {subscriptionsTotal}</p>
//       </div>
//     </div>
//   );
// };

// export default SummaryContainer;

import React, { useContext } from "react";
import { DataContext } from "../../context/DataContext";
import Loading from "../../common/components/Loading";

const SummaryContainer = () => {
  const { data: totals = {}, loading, error } = useContext(DataContext);
  const { salesTotal = 0, subscriptionsTotal = 0 } = totals || {};

  if (loading) return <div className="card"><Loading text="Loading totals..." /></div>;
  if (error) return <div className="card">Could not load totals: {error}</div>;

  return (
    <>
      <div className="card">
        <h4>CellFast sales</h4>
        <div className="value">${salesTotal}</div>
        <div className="small">Monthly total</div>
      </div>

      <div className="card">
        <h4>CellNow subscriptions</h4>
        <div className="value">${subscriptionsTotal}</div>
        <div className="small">Active subs</div>
      </div>
    </>
  );
};

export default SummaryContainer;
