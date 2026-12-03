export function getSchoolYear(date = new Date()) {
  const year = date.getFullYear();
  return date.getMonth() >= 5 ? `${year}–${year + 1}` : `${year - 1}–${year}`;
}
