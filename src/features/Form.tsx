import React, { useState } from "react";
import { CalcIcon } from "../icons";
import "./Form.css";

interface IForm {
  setMonthlyPayment: (a: string) => void;
  setTotalPayment: (a: string) => void;
}

export default function Form({ setMonthlyPayment, setTotalPayment }: IForm) {
  const [amount, setAmount] = useState({ clean: "", displayed: "" });
  const [term, setTerm] = useState("");
  const [interest, setInterest] = useState("");
  const [type, setType] = useState<"repayment" | "interest-only">("repayment");

  const [amountError, setAmountError] = useState("");
  const [interestError, setInterestError] = useState("");
  const [termError, setTermError] = useState("");

  function handleAmountFocus() {
    setAmount({ ...amount, displayed: amount.clean });
  }
  function handleAmountBlur() {
    setAmount({
      ...amount,
      displayed:
        amount.clean === "" ? "" : Number(amount.clean).toLocaleString("en-US"),
    });
  }
  function handleAmountChange(e: React.ChangeEvent<HTMLInputElement>) {
    setAmount({ clean: e.target.value, displayed: e.target.value });
    setAmountError(validateInput(e.target.value));
  }
  function handleInterestChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInterest(e.target.value);
    setInterestError(validateInput(e.target.value));
  }
  function handleTermChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTerm(e.target.value);
    setTermError(validateInput(e.target.value, false));
  }
  function handleCalculate(e: React.MouseEvent) {
    e.preventDefault();

    const amountMsg = validateInput(amount.clean);
    setAmountError(amountMsg);
    const interestMsg = validateInput(interest);
    setInterestError(interestMsg);
    const termMsg = validateInput(term, false);
    setTermError(termMsg);

    if (amountMsg || interestMsg || termMsg) return;

    // Calculate
    calculate();
  }
  function calculate() {
    const p = Number(amount.clean);
    const r = Number(interest) / 100 / 12;
    const n = Number(term) * 12;
    const res = p * ((r * (1 + r) ** n) / ((1 + r) ** n - 1));
    if (type === "interest-only") {
      setMonthlyPayment((0.01 * res).toFixed(2));
      setTotalPayment((0.01 * res * n).toFixed(2));
    } else {
      setMonthlyPayment(res.toFixed(2));
      setTotalPayment((res * n).toFixed(2));
    }
  }
  function handleClear() {
    setAmount({ clean: "", displayed: "" });
    setTerm("");
    setInterest("");
    setType("repayment");
    setMonthlyPayment("");
    setTotalPayment("");
    setAmountError("");
    setInterestError("");
    setTermError("");
  }
  return (
    <form className="form container">
      <header className="form__header">
        <h1>Mortgage Calculator</h1>
        <button className="form__clear-btn" type="reset" onClick={handleClear}>
          <span className="form__clear-txt">Clear All</span>
        </button>
      </header>
      <main className="form-content">
        <div>
          <label htmlFor="mortgage-amount">Mortgage Amount</label>
          <div
            className={`form__input ${amountError === "" ? "" : "form__input--error"}`}
          >
            <span
              className={`form__unit ${amountError === "" ? "" : "form__unit--error"}`}
            >
              £
            </span>
            <input
              autoFocus
              type="text"
              id="mortgage-amount"
              value={amount.displayed}
              onChange={handleAmountChange}
              onFocus={handleAmountFocus}
              onBlur={handleAmountBlur}
            />
          </div>
          {amountError && <p className="form__error">{amountError}</p>}
        </div>

        <div>
          <label htmlFor="mortgage-term">Mortgage Term</label>
          <div
            className={`form__input ${termError === "" ? "" : "form__input--error"}`}
          >
            <input
              type="text"
              id="mortgage-term"
              value={term}
              onChange={handleTermChange}
            />
            <span
              className={`form__unit form__unit--right ${termError === "" ? "" : "form__unit--error"}`}
            >
              years
            </span>
          </div>
          {termError && <p className="form__error">{termError}</p>}
        </div>

        <div>
          <label htmlFor="interest-rate">Interest Rate</label>
          <div
            className={`form__input ${interestError === "" ? "" : "form__input--error"}`}
          >
            <input
              type="text"
              id="interest-rate"
              value={interest}
              onChange={handleInterestChange}
            />
            <span
              className={`form__unit form__unit--right ${interestError === "" ? "" : "form__unit--error"}`}
            >
              %
            </span>
          </div>
          {interestError && <p className="form__error">{interestError}</p>}
        </div>

        <fieldset>
          <legend> Mortgage Type </legend>

          <div className="form__input form__input--radio">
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

          <div className="form__input form__input--radio">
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

        <button
          type="submit"
          onClick={handleCalculate}
          className="form__calc-btn"
        >
          <CalcIcon />
          <span>Calculate Repayments</span>
        </button>
      </main>
    </form>
  );
}

function validateInput(val: string, zeroAccepted = true) {
  if (val === "") {
    return "This field is required";
  } else if (Number.isFinite(Number(val))) {
    if (Number(val) < 0 || (Number(val) === 0 && !zeroAccepted)) {
      return "Invalid value";
    }
    return "";
  } else {
    return "Invalid value";
  }
}
