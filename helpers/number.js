export const numberEnToPer = (number) => {
  if (!number) return '۰';
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return number.toString().replace(/\d/g, (d) => persianDigits[parseInt(d)]);
}; 