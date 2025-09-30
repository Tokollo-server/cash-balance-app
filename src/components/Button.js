import React from "react";
import { Button } from "react-bootstrap";

// Component for action buttons (Deposit, Withdraw, Add Interest, Charges)
// It takes label, variant, onClick handler, and disabled state as props
const ActionButton = ({ label, variant, onClick, disabled }) => {
  return (
    <Button
      variant={variant}
      className="m-2"
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </Button>
  );
};

export default ActionButton;
