export function hisNow() {
  return new Date().toLocaleDateString("id-ID")
}

export function hisLong(date) {
  const [day, month, year] = date.split("/");

  return new Date(year, month - 1, day).toLocaleString('id-Id', {day: 'numeric', month: 'long', year: "numeric"})
}