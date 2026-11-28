import { formatCurrency } from "../../utils/money.js";
console.log('Test suite: Format currency');
console.log('converts cents to dollars');
if (formatCurrency(2092)==="20.92") {
  console.log('passed');
}
else {
  console.log('failed');
}
console.log('works with zero');
if (formatCurrency(0)==="0.00") {
  console.log('passed');
}
else {
  console.log('failed');
}
console.log('rounds off to nearest number');
if (formatCurrency(1000.4)==="10.00") {
  console.log('passed');
}
else {
  console.log('failed');
}
console.log('increments to next number if ends with .5');
if (formatCurrency(1000.5)==="10.01") {
  console.log('passed');
}
else {
  console.log('failed');
}
