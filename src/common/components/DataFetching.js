import React from "react";
import PropTypes from "prop-types";
import { useFetch } from "../../hooks/useFetch";
import Loading from "./Loading"; // ensure Loading component exists

const DataFetching = ({ endpoint }) => {
  const { loading, error, data } = useFetch(endpoint);

  const buildUI = () => {
    if (loading) return <Loading />;

    if (!loading && error) return <p>Ops! Something went wrong: {error}</p>;

    return (
      <ul>
        {Array.isArray(data) && data.map((element, idx) => (
          <li key={element.timestamp ?? idx}>
            {element.timestamp ?? "n/a"} - {element.amount ?? JSON.stringify(element)}
          </li>
        ))}
      </ul>
    );
  };

  return buildUI();
};

DataFetching.propTypes = {
  endpoint: PropTypes.string.isRequired
};

export default DataFetching;
