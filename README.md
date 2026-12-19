
# Loan EMI Calculator

A responsive Loan EMI Calculator built using React and Vite as part of the Credit Samadhaan Frontend Developer Assessment.

## Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Input validation for loan details.
- Supports zero-interest calculations.
- Visual principal and interest breakdown.
- Reset calculator functionality.
- Responsive user interface.
- Indian Rupee currency formatting.

## Technologies Used

- React.js
- JavaScript
- CSS3
- Vite

## EMI Calculation Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly instalments

For zero interest:

EMI = Principal / Number of Months

## Installation

1. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project directory:

   cd emi-calculator

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in the terminal.

## Testing

Tested loan calculations with different loan amounts, interest rates and tenures, including zero-interest calculations and invalid inputs.

## Author

Praveen Dane
