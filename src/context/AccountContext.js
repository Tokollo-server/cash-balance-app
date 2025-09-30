import React, { createContext, useReducer, useContext } from "react";

// Create the context object
const AccountContext = createContext();

//Initial global state
const initialState = { balance: 0 };

// Reducer function to handle state changes
const accountReducer = (state, action) => {
  const amount = parseFloat(action.payload);
  switch (action.type) {
    case "DEPOSIT":
      return { balance: state.balance + (isNaN(amount) ? 0 : amount) };
    case "WITHDRAW":
      return {
        balance: Math.max(state.balance - (isNaN(amount) ? 0 : amount), 0),
      };

    case "ADD_INTEREST":
      return { balance: state.balance + state.balance * 0.05 };
    case "CHARGES":
      return { balance: state.balance - state.balance * 0.15 };
    default:
      // Return unchanged state for unknown action
      return state;
  }
};

// Provider component to wrap the app and provide global state
export const AccountProvider = ({ children }) => {
  const [state, dispatch] = useReducer(accountReducer, initialState);

  return (
    <AccountContext.Provider value={{ state, dispatch }}>
      {children}
    </AccountContext.Provider>
  );
};

// Custom hook to use the account context
export const useAccount = () => {
  return useContext(AccountContext);
};
