# creditsamadhaanTask1
Loan EMI Calculator (React + Vite)

What it does
The user enters loan amount, annual interest rate and tenure in years. The app shows the monthly EMI, total interest and total payable amount. It is frontend-only, so no data leaves the browser.

What I used
React (Vite), plain CSS, and Intl-style locale formatting for Indian currency (₹ with lakh/crore grouping).

How I built it

Logic is separate from UI. The EMI calculation lives in its own pure function (calculateEmi.js), using EMI = P × r × (1+r)^n / ((1+r)^n − 1) with r as the monthly rate and n as months. It can be tested without React.
Edge case handled. At 0% interest the formula divides by zero, so I handle it separately (EMI = P / n) instead of showing NaN or Infinity.
Validation I thought through. Each field is required and must be a valid number. Amount must be above 0 with an upper limit, rate must be 0–50%, and tenure must be a positive whole number with a cap. Errors appear only after a field is touched (on blur), so the form doesn't show red messages while the user is still typing.
No invalid output. Results are hidden until all three inputs are valid, so the user never sees a wrong or misleading EMI.
Derived values, not extra state. EMI, interest and total are computed from the inputs on each render instead of being stored in state, which avoids stale values and extra effects.
Presentation. I used the Credit Samadhaan logo as a faded background and picked the blue and green theme from the logo, so it feels like part of the brand rather than a generic form.
README. It documents how to run the project, the formula, the validation rules and the assumptions.

Assumptions and trade-offs
Tenure is in years to keep the form simple. No backend, because nothing needs to be stored or fetched. A years/months toggle and unit tests for the formula are the next things I would add.

Links
GitHub: [your repo link]
Live demo: [your deployed link]
