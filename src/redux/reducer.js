import { SET_FILTER } from "./actions";

const initialState = {
  users: [
    { id: 1, name: "Anna" },
    { id: 2, name: "John" },
    { id: 3, name: "Maria" },
    { id: 4, name: "Daniel" },
    { id: 5, name: "Alex" },
    { id: 6, name: "Anastasia" },
  ],
  filter: "",
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
};

export default reducer;
