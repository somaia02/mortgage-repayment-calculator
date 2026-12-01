import { EmptyResIcon } from "../icons";
import "./Results.css";

interface IResults {
  monthlyPayment: string;
  totalPayment: string;
}
export default function Results({ monthlyPayment, totalPayment }: IResults) {
  return (
    <div className="results container">
      {monthlyPayment ? (
        <div className="results__complete">
          <p className="results__title">Your results</p>
          <p className="results__txt">
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click "Caclculate
            repayments" again.
          </p>
          <div className="results__values">
            <p className="results__txt">Your monthly repayments</p>
            <p className="results__monthly">
              £{Number(monthlyPayment).toLocaleString("en-US")}
            </p>
            <p className="results__txt">Total you'll repay over the term</p>
            <p className="results__total">
              £{Number(totalPayment).toLocaleString("en-US")}
            </p>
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
      <p className="results__title">Results shown here</p>
      <p className="results__txt">
        Complete the form and click "Calculate repayments" to see what your
        monthly repayments would be.
      </p>
    </div>
  );
}
