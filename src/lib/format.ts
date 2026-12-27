const numberFormatter = new Intl.NumberFormat("fa-IR");

// Persian locale with the Jalali calendar; fixed time zone avoids server/client mismatches
const dateFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  dateStyle: "long",
  timeZone: "Asia/Tehran",
});

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

export function formatToman(amount: number): string {
  return `${formatNumber(amount)} تومان`;
}

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}
