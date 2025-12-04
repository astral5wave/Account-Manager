import { createContext, useContext, useReducer } from "react";

const AppConfig = createContext();

const initialState = JSON.parse(localStorage.getItem("userData")) || {
  isLoggedIn: false,
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  country: "",
  city: "",
  rank: "Private",
  hashedPassword: "",
};

const reducer = (state, action) => {
  switch (action.type) {
    case "setData":
      return { ...state, ...action.payload };
    case "login":
      return { ...state, isLoggedIn: true };
    case "logout":
      return { ...initialState, isLoggedIn: false };
    default:
      return state;
  }
};

export const AppContext = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const updateLocal = (data) => {
    localStorage.setItem("userData", JSON.stringify(data));
  }; //store data to localstorage

  const logout = () => {
    localStorage.removeItem("userData");
    dispatch({ type: "logout" });
  };

  return (
    <AppConfig.Provider value={{ userData: state, dispatch, updateLocal, logout }}>
      {children}
    </AppConfig.Provider>
  );
};

export const useAppContext = () => useContext(AppConfig);
