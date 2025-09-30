# React Cash Balance Manager

A simple banking simulation app built with **ReactJS** that manages account balances using a **global state manager** (`useContext` or `useReducer`).  
The app provides options to deposit, withdraw, apply interest, and charge fees to simulate real banking operations.

---

##  Features

-  **Global State Management** with `useContext` or `useReducer`.
-  **Initial State**:
  ```js``
  balance: 0
## Account Operations

* Deposit → Increase balance by input value.

* Withdraw → Decrease balance by input value.

* Add Interest → Increase balance by 5%.

* Charges → Decrease balance by 15%.

- Reusable Button Component for all actions.

- Styled buttons with CSS or React UI libraries (e.g., React Bootstrap).
- Input box to enter deposit/withdrawal amounts.

- Live balance display that updates instantly.

 ## Project Setup
1. Create React App
npx create-react-app cash-balance-app
cd cash-balance-app

2. Start Development Server
npm start


Open http://localhost:3000
 in your browser.

## Components & Structure

App.js → Root component with global state provider.

BalanceDisplay.js → Shows the current balance.

Button.js → Reusable styled button component.

InputBox.js → Input field for entering amounts.

Global State

balance stored in a reducer or context.

Actions:

DEPOSIT

WITHDRAW

ADD_INTEREST

CHARGES

##  Usage

Enter an amount in the input box.

Click Deposit → Balance increases by entered amount.

Click Withdraw → Balance decreases by entered amount.

Click Add Interest → Balance increases by 5%.

Click Charges → Balance decreases by 15%.

The balance updates dynamically on the screen.

## Deployment

To build the app for production:

npm run build


Deploy using:

GitHub Pages

Netlify

Vercel
