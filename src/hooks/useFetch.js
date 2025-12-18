import { useEffect, useReducer } from "react";

const initialState = {
  loading: false,
  error: "",
  data: []
};

function apiReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: "" };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, data: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export const useFetch = (endpoint) => {
  const [state, dispatch] = useReducer(apiReducer, initialState);

  useEffect(() => {
    if (!endpoint) return;

    dispatch({ type: "FETCH_START" });

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw Error(res.statusText);
        return res.json();
      })
      .then((json) => dispatch({ type: "FETCH_SUCCESS", payload: json }))
      .catch((err) =>
        dispatch({ type: "FETCH_ERROR", payload: err.message })
      );
  }, [endpoint]);

  return state;
};
