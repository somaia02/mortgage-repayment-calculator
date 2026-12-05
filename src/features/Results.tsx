import { EmptyResIcon } from "../icons";
import "./Results.css";

interface IResults {
  monthlyPayment: string;
  totalPayment: string;
  resRef: React.Ref<HTMLElement>;
}
export default function Results({
  monthlyPayment,
  totalPayment,
  resRef,
}: IResults) {
  return (
    <section
      className="results container"
      aria-live="polite"
      tabIndex={-1}
      ref={resRef}
    >
      {monthlyPayment ? (
        <div className="results__complete">
          <h2 className="results__title">Your results</h2>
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
    </section>
  );
}

function EmptyResults() {
  return (
    <div className="results__empty">
      <EmptyResIcon />
      <h2 className="results__title">Results shown here</h2>
      <p className="results__txt">
        Complete the form and click "Calculate repayments" to see what your
        monthly repayments would be.
      </p>
    </div>
  );
}
