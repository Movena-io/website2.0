// One sample job that every walkthrough step shows, so the visitor follows the same
// customer from enquiry to invoice. Fictional demo data, the same job as #104 in the hero dashboard.
export const sampleJob = {
  customer: "Familien Berg · #104",
  from: "København",
  to: "Aarhus",
  date: "Fredag 18. september",
  shortDate: "18.09",
  time: "08:00–12:00",
  home: "4 rum · 96 m²",
  contact: "+45 12 34 56 78",
  lines: [
    { label: "3 medarbejdere · 4 timer", amount: 5400 },
    { label: "Flyttebil · 25 m³", amount: 1250 },
    { label: "Grundpris og tillæg", amount: 5800 },
  ],
  staff: ["Sofie O.", "Viktor L.", "Lasse P."],
  vehicle: "Bil 01 · 25 m³",
  hours: "4 timer",
};

export const sampleTotal = sampleJob.lines.reduce((sum, line) => sum + line.amount, 0);

export const kr = (amount: number) => `${amount.toLocaleString("da-DK")} kr.`;
