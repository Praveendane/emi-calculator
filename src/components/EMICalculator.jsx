
import { useState } from "react";
import "./EMICalculator.css";

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  // Validate all input fields
  const validateInputs = () => {
    const newErrors = {};

    if (
      loanAmount.trim() === "" ||
      !Number.isFinite(Number(loanAmount)) ||
      Number(loanAmount) <= 0
    ) {
      newErrors.loanAmount = "Enter a valid loan amount.";
    }

    if (
      interestRate.trim() === "" ||
      !Number.isFinite(Number(interestRate)) ||
      Number(interestRate) < 0
    ) {
      newErrors.interestRate = "Enter a valid interest rate.";
    }

    if (
      tenure.trim() === "" ||
      !Number.isFinite(Number(tenure)) ||
      Number(tenure) <= 0
    ) {
      newErrors.tenure = "Enter a valid loan tenure.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Format values in Indian currency
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  // Calculate EMI and repayment details
  const handleCalculate = (event) => {
    event.preventDefault();

    if (!validateInputs()) {
      setResult(null);
      return;
    }

    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 1200;
    const months = Number(tenure) * 12;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * factor) /
        (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - principal);

    setResult({
      principal,
      emi,
      totalPayment,
      totalInterest,
    });
  };

  // Handle input changes
  const handleChange = (field, value, setter) => {
    setter(value);

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setResult(null);
  };

  // Reset calculator
  const handleReset = () => {
    setLoanAmount("500000");
    setInterestRate("10");
    setTenure("5");
    setErrors({});
    setResult(null);
  };

  // Calculate breakdown percentages safely
  const principalPercentage = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  const interestPercentage = result
    ? (result.totalInterest / result.totalPayment) * 100
    : 0;

  return (
    <main className="page-container">
      {/* Header */}
      <header className="page-header">
        <div className="brand">
          <div className="brand-icon">₹</div>
          <span>Credit Samadhaan</span>
        </div>

        <span className="header-label">
          FINANCIAL TOOLS
        </span>
      </header>

      {/* Main calculator section */}
      <section className="calculator-section">
        <div className="intro">
          <span className="eyebrow">PLAN YOUR LOAN</span>

          <h1>Loan EMI Calculator</h1>

          <p>
            Calculate your monthly instalment and understand
            your total loan repayment before making a decision.
          </p>
        </div>

        <div className="calculator-card">
          <form onSubmit={handleCalculate} noValidate>
            <div className="form-heading">
              <h2>Loan Details</h2>
              <span>Enter your loan information</span>
            </div>

            {/* Loan Amount */}
            <div className="input-group">
              <label htmlFor="loanAmount">
                Loan Amount (₹)
              </label>

              <input
                id="loanAmount"
                type="number"
                min="1"
                placeholder="e.g. 500000"
                value={loanAmount}
                aria-invalid={Boolean(errors.loanAmount)}
                aria-describedby={
                  errors.loanAmount ? "loanAmount-error" : undefined
                }
                onChange={(e) =>
                  handleChange(
                    "loanAmount",
                    e.target.value,
                    setLoanAmount
                  )
                }
              />

              {errors.loanAmount && (
                <p
                  id="loanAmount-error"
                  className="error-message"
                >
                  {errors.loanAmount}
                </p>
              )}
            </div>

            {/* Interest Rate */}
            <div className="input-group">
              <label htmlFor="interestRate">
                Annual Interest Rate (%)
              </label>

              <input
                id="interestRate"
                type="number"
                min="0"
                step="any"
                placeholder="e.g. 10"
                value={interestRate}
                aria-invalid={Boolean(errors.interestRate)}
                aria-describedby={
                  errors.interestRate ? "interestRate-error" : undefined
                }
                onChange={(e) =>
                  handleChange(
                    "interestRate",
                    e.target.value,
                    setInterestRate
                  )
                }
              />

              {errors.interestRate && (
                <p
                  id="interestRate-error"
                  className="error-message"
                >
                  {errors.interestRate}
                </p>
              )}
            </div>

            {/* Loan Tenure */}
            <div className="input-group">
              <label htmlFor="tenure">
                Loan Tenure (Years)
              </label>

              <input
                id="tenure"
                type="number"
                min="0.01"
                step="any"
                placeholder="e.g. 5"
                value={tenure}
                aria-invalid={Boolean(errors.tenure)}
                aria-describedby={
                  errors.tenure ? "tenure-error" : undefined
                }
                onChange={(e) =>
                  handleChange(
                    "tenure",
                    e.target.value,
                    setTenure
                  )
                }
              />

              {errors.tenure && (
                <p
                  id="tenure-error"
                  className="error-message"
                >
                  {errors.tenure}
                </p>
              )}
            </div>

            <button
              className="calculate-button"
              type="submit"
            >
              Calculate EMI
            </button>
          </form>

          {/* Calculation Results */}
          {result && (
            <section
              className="result-section"
              aria-live="polite"
            >
              <div className="emi-result">
                <span>Your Monthly EMI</span>

                <h2>{formatCurrency(result.emi)}</h2>
              </div>

              <div className="result-details">
                <div className="result-item">
                  <span>Total Interest</span>

                  <strong>
                    {formatCurrency(result.totalInterest)}
                  </strong>
                </div>

                <div className="result-item">
                  <span>Total Repayment</span>

                  <strong>
                    {formatCurrency(result.totalPayment)}
                  </strong>
                </div>
              </div>

              {/* Principal and Interest Breakdown */}
              <div className="breakdown-section">
                <h3>Loan Breakdown</h3>

                <div
                  className="breakdown-bar"
                  role="img"
                  aria-label={`Principal ${principalPercentage.toFixed(
                    1
                  )} percent, interest ${interestPercentage.toFixed(
                    1
                  )} percent`}
                >
                  <div
                    className="principal-bar"
                    style={{
                      width: `${principalPercentage}%`,
                    }}
                  />

                  <div
                    className="interest-bar"
                    style={{
                      width: `${interestPercentage}%`,
                    }}
                  />
                </div>

                <div className="breakdown-legend">
                  <div>
                    <span className="legend-dot principal-dot" />
                    <span>Principal</span>

                    <strong>
                      {formatCurrency(result.principal)}
                    </strong>
                  </div>

                  <div>
                    <span className="legend-dot interest-dot" />
                    <span>Total Interest</span>

                    <strong>
                      {formatCurrency(result.totalInterest)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Reset Button */}
              <button
                type="button"
                className="reset-button"
                onClick={handleReset}
              >
                Reset Calculator
              </button>
            </section>
          )}
        </div>

        <p className="disclaimer">
          This calculator provides an estimate. Actual loan
          terms may vary depending on the lender.
        </p>
      </section>
    </main>
  );
}

export default EMICalculator;
