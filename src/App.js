import React, { useState } from "react";
import { Container, Row, Col, Form, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import ActionButton from "./components/Button";
import BalanceDisplay from "./components/BalanceDisplay";
import { useAccount } from "./context/AccountContext";

function App() {
  // Access global state and dispatch
  const { state, dispatch } = useAccount();

  // Local state for input field
  const [amount, setAmount] = useState("");

  // Check if input is a va;id number
  const isValidAmount = !isNaN(amount) && amount.trim() !== "";

  return (
    <Container className="text-center mt-5">
      <Card className="p-4 shadow">
        {/*} App Title */}
        <h2 className="mb-4 text-primary">
          Banking App (Cash Balance Manager).
        </h2>

        {/* Display the current balance */}
        <BalanceDisplay balance={state.balance} />

        {/* Input field for amount(deposits and withdrawals) */}
        <Form.Control
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="my-3"
        />

        {/* Action buttons for deposit and withdraw */}
        <Row className="justify-content-center">
          <Col md="auto">
            {/*Deposit Button */}
            <ActionButton
              label="Deposit"
              variant="success"
              onClick={() => dispatch({ type: "DEPOSIT", payload: amount })}
              disabled={!isValidAmount}
            />

            {/*Withdraw Button */}
            <ActionButton
              label="Withdraw"
              variant="warning"
              onClick={() => dispatch({ type: "WITHDRAW", payload: amount })}
              disabled={!isValidAmount}
            />

            {/* Add 5% Interest Button */}
            <ActionButton
              label={`Apply Charges (R ${(state.balance * 0.15).toFixed(2)})`}
              variant="danger"
              onClick={() => dispatch({ type: "CHARGES" })}
            />
            <ActionButton
              label={`Add interest (R ${(state.balance * 0.05).toFixed(2)})`}
              variant="info"
              onClick={() => dispatch({ type: "ADD_INTEREST" })}
            />
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default App;
