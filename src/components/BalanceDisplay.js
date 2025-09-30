import React from "react";

// Simple stateless display component
const BalanceDisplay = ({ balance }) => {
  return (
    <h4 className="mb-4">
      Current Balance:{" "}
      <span className="text-success">R {balance.toFixed(2)}</span>
    </h4>
  );
};

export default BalanceDisplay;
// This component receives the balance as a prop and displays it in a formatted manner.
