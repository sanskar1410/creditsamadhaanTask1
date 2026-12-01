import { useState } from "react";
import { calculateEmi } from "./calculateEmi";
import "./App.css";

function formatMoney(value) {
  return value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
}

function validate(name, value) {
  if (value === "") return "This field is required";

  const num = Number(value);
  if (isNaN(num)) return "Enter a valid number";

  if (name === "amount") {
    if (num <= 0) return "Amount must be greater than 0";
    if (num > 100000000) return "Amount cannot be more than 10 crore";
  }

  if (name === "rate") {
    if (num < 0) return "Rate cannot be negative";
    if (num > 50) return "Rate cannot be more than 50%";
  }

  if (name === "tenure") {
    if (!Number.isInteger(num)) return "Tenure must be a whole number";
    if (num <= 0) return "Tenure must be greater than 0";
    if (num > 40) return "Tenure cannot be more than 40 years";
  }

  return "";
}

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [touched, setTouched] = useState({});

  const errors = {
    amount: validate("amount", amount),
    rate: validate("rate", rate),
    tenure: validate("tenure", tenure),
  };

  const isValid = !errors.amount && !errors.rate && !errors.tenure;

  const handleBlur = (name) => {
    setTouched({ ...touched, [name]: true });
  };

  const result = isValid
    ? calculateEmi(Number(amount), Number(rate), Number(tenure) * 12)
    : null;

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>

      <div className="field">
        <label htmlFor="amount">Loan Amount (₹)</label>
        <input
          id="amount"
          type="number"
          placeholder="e.g. 500000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          onBlur={() => handleBlur("amount")}
        />
        {touched.amount && errors.amount && (
          <p className="error">{errors.amount}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="rate">Interest Rate (% per year)</label>
        <input
          id="rate"
          type="number"
          placeholder="e.g. 8.5"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          onBlur={() => handleBlur("rate")}
        />
        {touched.rate && errors.rate && <p className="error">{errors.rate}</p>}
      </div>

      <div className="field">
        <label htmlFor="tenure">Tenure (years)</label>
        <input
          id="tenure"
          type="number"
          placeholder="e.g. 5"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          onBlur={() => handleBlur("tenure")}
        />
        {touched.tenure && errors.tenure && (
          <p className="error">{errors.tenure}</p>
        )}
      </div>

      {result && (
        <div className="result">
          <p>
            Monthly EMI: <strong>{formatMoney(result.emi)}</strong>
          </p>
          <p>
            Total Interest: <strong>{formatMoney(result.totalInterest)}</strong>
          </p>
          <p>
            Total Payable: <strong>{formatMoney(result.totalPayable)}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
