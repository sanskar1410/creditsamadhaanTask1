
export function calculateEmi(amount, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  let emi;
  if (monthlyRate === 0) {
    emi = amount / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    emi = (amount * monthlyRate * factor) / (factor - 1);
  }

  const totalPayable = emi * months;
  const totalInterest = totalPayable - amount;

  return { emi, totalInterest, totalPayable };
}
