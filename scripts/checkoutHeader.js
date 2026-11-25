import { calculateCartQuantity } from "../data/cart.js";
export function renderCheckoutHeader(){
  let middleSectionHtml=document.querySelector('.js-checkout-header-middle-section');
  middleSectionHtml.innerHTML=`Checkout (<a class="return-to-home-link"
    href="amazon.html">${calculateCartQuantity()}</a>)`;
}