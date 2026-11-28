import { useState } from "react";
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

  function handleCalculate(e: React.MouseEvent) {
    e.preventDefault();

    // Handle missing Fields
    setAmountError(amount === "" ? "This field is required" : "");
    setInterestError(interest === "" ? "This field is required" : "");
    setTermError(term === "" ? "This field is required" : "");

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
            onChange={(e) => setAmount(e.target.value)}
          />
          {amountError && <p>{amountError}</p>}
        </div>

        <label htmlFor="mortgage-term">Mortgage Term</label>
        <div className="form__mortgage-term">
          <input
            type="text"
            id="mortgage-term"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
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
            onChange={(e) => setInterest(e.target.value)}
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
