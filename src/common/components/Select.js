// import React from "react";
// import PropTypes from "prop-types";

// const Select = ({ handleChange, id, label, options }) => {
//   return (
//     <>
//       <label htmlFor={id}>{label}</label>
//       <div className="field">
//         <select id={id} onChange={handleChange}>
//           <option value="">--</option>
//           {options.map((option) => (
//             <option key={option.value} value={option.value}>
//               {option.label}
//             </option>
//           ))}
//         </select>
//       </div>
//     </>
//   );
// };

// Select.propTypes = {
//   handleChange: PropTypes.func.isRequired,
//   options: PropTypes.array.isRequired,
//   id: PropTypes.string.isRequired,
//   label: PropTypes.string.isRequired
// };

// export default Select;

import React from "react";
import PropTypes from "prop-types";

const Select = ({ handleChange, id, label, options }) => {
  return (
    <>
      <label htmlFor={id} className="small">{label}</label>
      <div className="field">
        <select id={id} onChange={handleChange} aria-label={label}>
          <option value="">--</option>
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="chevron-wrapper">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </>
  );
};

Select.propTypes = {
  handleChange: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  options: PropTypes.array.isRequired
};

export default Select;
