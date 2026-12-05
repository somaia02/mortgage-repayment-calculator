import { useState, useRef } from "react";
import Form from "./features/Form";
import Results from "./features/Results";
import "./App.css";

function App() {
  const [monthlyPayment, setMonthlyPayment] = useState("");
  const [totalPayment, setTotalPayment] = useState("");
  const resRef = useRef(null);

  return (
    <div className="calculator">
      <Form
        setMonthlyPayment={setMonthlyPayment}
        setTotalPayment={setTotalPayment}
        resRef={resRef}
      />
      <Results
        monthlyPayment={monthlyPayment}
        totalPayment={totalPayment}
        resRef={resRef}
      />
    </div>
  );
}

export default App;
