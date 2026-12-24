import { formatCurrency } from "../utils/money.js";
import { cart, calculateCartQuantity, saveToStorage, clearCart } from "./cart.js";
import { products } from "./products.js";
import { addOrder } from "./orders.js";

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
        if (matchingItem.deliveryOptionId==="1") {
          shippingCost+=0;
        }
        else if (matchingItem.deliveryOptionId==="2") {
          shippingCost+=499;
        }
        else if (matchingItem.deliveryOptionId==="3") {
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

    <button class="place-order-button button-primary js-place-order-button">
      Place your order
    </button>
  `
  document.querySelector('.js-place-order-button')
  .addEventListener('click',async ()=>{

    try {
      const response = await fetch('https://supersimplebackend.dev/orders',{
        method:'POST',
        headers:{
          'content-type':'application/json'
        },
        body: JSON.stringify({
          cart:cart
        })
      });
      const order= await response.json();
      addOrder(order);
    }

    catch(error) {
      console.log('Unexpected error.Please try again later');
    }
    clearCart();
    saveToStorage();
    window.location.href='orders.html';
    
  });
}

