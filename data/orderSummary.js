import { formatCurrency } from "../utils/money.js";
import { cart, calculateCartQuantity } from "./cart.js";
import { products } from "./products.js";

let cartQuantity = calculateCartQuantity();
export function renderOrderSummary() {
  let itemsCost=0;
  let shippingCost=0;
  let matchingItem;
  let orderSummaryHtmlElement=document.querySelector('.js-payment-summary');

  cart.forEach((cartItem) => {
    products.forEach((product)=>{
      if (cartItem.productId===product.id) {
        matchingItem=cartItem;
        itemsCost+=matchingItem.quantity*product.priceCents;
        if (matchingItem.deliveryId==="1") {
          shippingCost+=0;
        }
        else if (matchingItem.deliveryId==="2") {
          shippingCost+=499;
        }
        else if (matchingItem.deliveryId==="3") {
          shippingCost+=999;
        }
      }
    })
  });
  let totalBeforeTax=itemsCost+shippingCost;
  let taxAmount=Math.round(totalBeforeTax*0.1);
  let totalAmount=totalBeforeTax+taxAmount;
  orderSummaryHtmlElement.innerHTML=`
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div class="js-payment-summary-cart-items">Items (${calculateCartQuantity()}):</div>
      <div class="payment-summary-money">$${formatCurrency(itemsCost)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money js-payment-summary-shipping">$${formatCurrency(shippingCost)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">$${formatCurrency(totalBeforeTax)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">${formatCurrency(taxAmount)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money js-payment-summary-money">$${formatCurrency(totalAmount)}</div>
    </div>

    <button class="place-order-button button-primary">
      Place your order
    </button>
  `
}
