import React, { useState } from "react";
import { CalcIcon } from "../icons";
import "./Form.css";

interface IForm {
  amount: string;
  setAmount: (a: string) => void;
  term: string;
  setTerm: (t: string) => void;
  interest: string;
  setInterest: (i: string) => void;
  type: "repayment" | "interest-only";
  setType: (t: "repayment" | "interest-only") => void;
  calculate: () => void;
  onClear: () => void;
}

export default function Form({
  amount,
  setAmount,
  term,
  setTerm,
  interest,
  setInterest,
  type,
  setType,
  calculate,
  onClear,
}: IForm) {
  const [amountError, setAmountError] = useState("");
  const [interestError, setInterestError] = useState("");
  const [termError, setTermError] = useState("");

  function handleAmountChange(e: React.ChangeEvent<HTMLInputElement>) {
    setAmount(e.target.value);
    validateInput(setAmountError, e.target.value);
  }
  function handleInterestChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInterest(e.target.value);
    validateInput(setInterestError, e.target.value);
  }
  function handleTermChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTerm(e.target.value);
    validateInput(setTermError, e.target.value);
  }
  function handleCalculate(e: React.MouseEvent) {
    e.preventDefault();

    validateInput(setAmountError, amount);
    validateInput(setInterestError, interest);
    validateInput(setTermError, term);

    // Calculate
    calculate();
  }
  return (
    <form className="form">
      <header className="form__header">
        <h1>Mortgage Calculator</h1>
        <button className="form__clear-btn" type="reset" onClick={onClear}>
          Clear All
        </button>
      </header>
      <main className="form-content">
        <label htmlFor="mortgage-amount">Mortgage Amount</label>
        <div className="form__mortgage-amount">
          <span>£</span>
          <input
            type="text"
            id="mortgage-amount"
            value={amount}
            onChange={handleAmountChange}
          />
          {amountError && <p>{amountError}</p>}
        </div>

        <label htmlFor="mortgage-term">Mortgage Term</label>
        <div className="form__mortgage-term">
          <input
            type="text"
            id="mortgage-term"
            value={term}
            onChange={handleTermChange}
          />
          <span>years</span>
          {termError && <p>{termError}</p>}
        </div>

        <label htmlFor="interest-rate">Interest Rate</label>
        <div className="form__interest-rate">
          <input
            type="text"
            id="interest-rate"
            value={interest}
            onChange={handleInterestChange}
          />
          <span>%</span>
          {interestError && <p>{interestError}</p>}
        </div>

        <fieldset>
          <legend> Mortgage Type </legend>

          <div>
            <input
              type="radio"
              name="mortgage-type"
              value="repayment"
              id="repayment"
              checked={type === "repayment"}
              onChange={(e) =>
                setType(e.target.value as "repayment" | "interest-only")
              }
            />
            <label htmlFor="repayment">Repayment</label>
          </div>

          <div>
            <input
              type="radio"
              name="mortgage-type"
              value="interest-only"
              id="interest-only"
              checked={type === "interest-only"}
              onChange={(e) =>
                setType(e.target.value as "repayment" | "interest-only")
              }
            />
            <label htmlFor="interest-only">Interest Only</label>
          </div>
        </fieldset>

        <button type="submit" onClick={handleCalculate}>
          <CalcIcon />
          <span>Calculate Repayments</span>
        </button>
      </main>
    </form>
  );
}

function validateInput(setError: (i: string) => void, val: string) {
  if (val === "") {
    setError("This field is required");
  } else if (Number.isFinite(Number(val))) {
    setError("");
  } else {
    setError("Invalid value");
  }
}
