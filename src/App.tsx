import { useState } from "react";
import Form from "./features/Form";
import Results from "./features/Results";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [term, setTerm] = useState("");
  const [interest, setInterest] = useState("");
  const [type, setType] = useState<"repayment" | "interest-only">("repayment");
  const [monthlyPayment, setMonthlyPayment] = useState("");
  const [totalPayment, setTotalPayment] = useState("");

  function handleClear() {
    setAmount("");
    setTerm("");
    setInterest("");
    setType("repayment");
    setMonthlyPayment("");
    setTotalPayment("");
  }

  function calculate() {
    if (!amount || !interest || !term) {
      setMonthlyPayment("");
      setTotalPayment("");
      return;
    }
    const p = Number(amount);
    const r = Number(interest) / 100 / 12;
    const n = Number(term) * 12;
    const res = p * ((r * (1 + r) ** n) / ((1 + r) ** n - 1));
    if (type == "interest-only") {
      setMonthlyPayment((0.01 * res).toFixed(2));
      setTotalPayment((0.01 * res * n).toFixed(2));
    } else {
      setMonthlyPayment(res.toFixed(2));
      setTotalPayment((res * n).toFixed(2));
    }
  }
  return (
    <>
      <Form
        amount={amount}
        term={term}
        interest={interest}
        type={type}
        setAmount={setAmount}
        setTerm={setTerm}
        setInterest={setInterest}
        setType={setType}
        calculate={calculate}
        onClear={handleClear}
      />
      <Results monthlyPayment={monthlyPayment} totalPayment={totalPayment} />
    </>
  );
}

export default App;
