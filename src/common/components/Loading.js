// import React from "react";

// const Loading = () => <div>Loading...</div>;

// export default Loading;

import React from "react";

const Loading = ({ text = "Loading..." }) => {
  return (
    <div className="loading">
      <svg width="18" height="18" viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <g transform="translate(1 1)" strokeWidth="2" fill="none" fillRule="evenodd">
          <circle strokeOpacity=".3" cx="18" cy="18" r="18"></circle>
          <path d="M36 18c0-9.94-8.06-18-18-18">
            <animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="1s" repeatCount="indefinite"/>
          </path>
        </g>
      </svg>
      <span className="small">{text}</span>
    </div>
  );
};

export default Loading;
