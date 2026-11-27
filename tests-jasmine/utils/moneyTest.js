import { formatCurrency } from "../../utils/money.js";

describe('test suite: formatCurrency', ()=>{
  it('converts cents to dollars', ()=>{
    expect(formatCurrency(2095)).toEqual('20.95');
  });
  it('works with zero',()=>{
    expect(formatCurrency(0)).toEqual('0.00');
  })
  it ('rounds off to nearest number', ()=>{
    expect(formatCurrency(1000.4)).toEqual('10.00');
  })
  it ('increments to next number if ends with .5',()=>{
    expect(formatCurrency(1000.5)).toEqual('10.01');
  })
});