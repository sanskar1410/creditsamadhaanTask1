# Loan EMI Calculator

A small EMI calculator built with React (Vite). Enter the loan amount, yearly interest rate and tenure, and it shows the monthly EMI, total interest and total payable amount.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = tenure in months (years × 12)

Total payable = EMI × n, and total interest = total payable − P.

If the interest rate is 0%, the formula divides by zero, so EMI is simply `P / n`.

## Validation

- All fields are required and must be valid numbers
- Amount: greater than 0, up to 10 crore
- Interest rate: 0 to 50%
- Tenure: whole number of years, 1 to 40
- Error messages show after a field is touched (on blur)
- Results are shown only when all inputs are valid

## Project structure

- `src/calculateEmi.js` – EMI calculation (plain JS, no React)
- `src/App.jsx` – form, validation and result display
- `src/App.css` – basic styling

## Notes

- Everything runs in the browser. There is no backend and no data is sent anywhere.
- Tenure is taken in years to keep the form simple.
