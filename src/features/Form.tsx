import React, { useId, useState } from "react";
import { CalcIcon } from "../icons";
import "./Form.css";

interface IForm {
  setMonthlyPayment: (a: string) => void;
  setTotalPayment: (a: string) => void;
  resRef: React.RefObject<HTMLElement | null>;
}

export default function Form({
  setMonthlyPayment,
  setTotalPayment,
  resRef,
}: IForm) {
  const [amount, setAmount] = useState({ clean: "", displayed: "" });
  const [term, setTerm] = useState("");
  const [interest, setInterest] = useState("");
  const [type, setType] = useState<"repayment" | "interest-only">("repayment");

  const [amountError, setAmountError] = useState("");
  const [interestError, setInterestError] = useState("");
  const [termError, setTermError] = useState("");
  const errorId = useId();
  const inputId = useId();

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
  function handleCalculate(e: React.SubmitEvent) {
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
    if (resRef) {
      resRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  function calculate() {
    const p = Number(amount.clean);
    const r = Number(interest) / 100 / 12;
    const n = Number(term) * 12;
    const res = p * ((r * (1 + r) ** n) / ((1 + r) ** n - 1));
    if (type === "interest-only") {
      setMonthlyPayment((p * r).toFixed(2));
      setTotalPayment((p * r * n).toFixed(2));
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
    <form className="form container" onSubmit={handleCalculate}>
      <header className="form__header">
        <h1>Mortgage Calculator</h1>
        <button className="form__clear-btn" type="reset" onClick={handleClear}>
          <span className="form__clear-txt">Clear All</span>
        </button>
      </header>
      <main className="form-content">
        <div>
          <label htmlFor={inputId + "-amount"}>Mortgage Amount</label>
          <div
            className={`form__input ${amountError === "" ? "" : "form__input--error"}`}
          >
            <span className="form__unit">£</span>
            <input
              autoFocus
              type="text"
              id={inputId + "-amount"}
              value={amount.displayed}
              onChange={handleAmountChange}
              onFocus={handleAmountFocus}
              onBlur={handleAmountBlur}
              aria-invalid={amountError !== ""}
              aria-errormessage={errorId + "-amount"}
            />
          </div>
          <p
            className="form__error"
            id={errorId + "-amount"}
            aria-live="polite"
          >
            {amountError}
          </p>
        </div>

        <div className="form__term-and-rate">
          <div>
            <label htmlFor={inputId + "-term"}>Mortgage Term</label>
            <div
              className={`form__input ${termError === "" ? "" : "form__input--error"}`}
            >
              <input
                type="text"
                id={inputId + "-term"}
                value={term}
                onChange={handleTermChange}
                aria-invalid={termError !== ""}
                aria-errormessage={errorId + "-term"}
              />
              <span className="form__unit form__unit--right">years</span>
            </div>
            <p
              className="form__error"
              id={errorId + "-term"}
              aria-live="polite"
            >
              {termError}
            </p>
          </div>
          <div>
            <label htmlFor={inputId + "-interest"}>Interest Rate</label>
            <div
              className={`form__input ${interestError === "" ? "" : "form__input--error"}`}
            >
              <input
                type="text"
                id={inputId + "-interest"}
                value={interest}
                onChange={handleInterestChange}
                aria-invalid={interestError !== ""}
                aria-errormessage={errorId + "-interest"}
              />
              <span className="form__unit form__unit--right">%</span>
            </div>
            <p
              className="form__error"
              id={errorId + "-interest"}
              aria-live="polite"
            >
              {interestError}
            </p>
          </div>
        </div>

        <fieldset>
          <legend> Mortgage Type </legend>

          <div className="form__input form__input--radio">
            <input
              type="radio"
              name="mortgage-type"
              value="repayment"
              id={inputId + "-repayment"}
              checked={type === "repayment"}
              onChange={(e) =>
                setType(e.target.value as "repayment" | "interest-only")
              }
            />
            <label htmlFor={inputId + "-repayment"}>Repayment</label>
          </div>

          <div className="form__input form__input--radio">
            <input
              type="radio"
              name="mortgage-type"
              value="interest-only"
              id={inputId + "-interest-only"}
              checked={type === "interest-only"}
              onChange={(e) =>
                setType(e.target.value as "repayment" | "interest-only")
              }
            />
            <label htmlFor={inputId + "-interest-only"}>Interest Only</label>
          </div>
        </fieldset>

        <button type="submit" className="form__calc-btn">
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
