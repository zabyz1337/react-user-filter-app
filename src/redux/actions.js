export const SET_FILTER = "SET_FILTER";

export const setFilter = (value) => {
  return {
    type: SET_FILTER,
    payload: value,
  };
};
