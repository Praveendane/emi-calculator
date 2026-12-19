
# Loan EMI Calculator

A responsive Loan EMI Calculator built using React and Vite as part of the Credit Samadhaan Frontend Developer Assessment.

## Live Repository

https://github.com/Praveendane/emi-calculator

## Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Input validation for loan details.
- Supports zero-interest calculations.
- Visual principal and interest breakdown.
- Reset calculator functionality.
- Responsive user interface for desktop and mobile.
- Indian Rupee currency formatting.

## Technologies Used

- React.js
- JavaScript (ES6+)
- CSS3
- Vite
- Git and GitHub

## EMI Calculation Formula

For loans with interest:

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate (Annual rate / 12 / 100)
- N = Total number of monthly instalments

For zero-interest loans:

EMI = Principal / Number of Months

## Project Structure

src/
├── components/
│   ├── EMICalculator.jsx
│   └── EMICalculator.css
├── App.jsx
├── App.css
├── index.css
└── main.jsx

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/Praveendane/emi-calculator.git

2. Navigate to the project directory:

   cd emi-calculator

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in the terminal.

## Testing

Tested with different loan amounts, interest rates and tenures, including:

- Standard interest calculations.
- Zero-interest calculations.
- Invalid and empty input values.
- Input changes after calculation.
- Reset functionality.
- Principal and interest breakdown.

## Author

Praveen Dane

GitHub: https://github.com/Praveendane
