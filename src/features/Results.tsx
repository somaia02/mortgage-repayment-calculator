import { EmptyResIcon } from "../icons";
import "./Results.css";

interface IResults {
  monthlyPayment: string;
  totalPayment: string;
}
export default function Results({ monthlyPayment, totalPayment }: IResults) {
  return (
    <div className="results">
      {monthlyPayment ? (
        <div className="results__complete">
          <p>Your results</p>
          <p>
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click "Caclculate
            repayments" again.
          </p>
          <div className="results__values">
            <p>Your monthly repayments</p>
            <p>£{monthlyPayment}</p>
            <p>Total you'll repay over the term</p>
            <p>£{totalPayment}</p>
          </div>
        </div>
      ) : (
        <EmptyResults />
      )}
    </div>
  );
}

function EmptyResults() {
  return (
    <div className="results__empty">
      <EmptyResIcon />
      <p>Results shown here</p>
      <p>
        Complete the form and click "Calculate repayments" to see what your
        monthly repayments would be.
      </p>
    </div>
  );
}
