import { useState } from "react";
import Form from "./features/Form";
import Results from "./features/Results";
import "./App.css";

function App() {
  const [monthlyPayment, setMonthlyPayment] = useState("");
  const [totalPayment, setTotalPayment] = useState("");

  return (
    <div className="calculator">
      <Form
        setMonthlyPayment={setMonthlyPayment}
        setTotalPayment={setTotalPayment}
      />
      <Results monthlyPayment={monthlyPayment} totalPayment={totalPayment} />
    </div>
  );
}

export default App;
