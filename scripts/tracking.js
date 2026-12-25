import { products, loadProductsFetch, Product } from "../data/products.js";
import { orders, showCartQuantity } from "../data/orders.js";

let trackingHtmlElement= document.querySelector('.js-main');
const url= new URL(window.location.href);
const productId= url.searchParams.get('productId');
const orderId= url.searchParams.get('orderId');
console.log(orderId);
console.log(productId);


async function loadPage(){
  try {
    await loadProductsFetch();
  }
  catch(error){
    console.log('Unexpected error. Please try again later.');
  }
  showCartQuantity();
  renderTrackingHtml();
}
loadPage();

function renderTrackingHtml(){
  const matchingOrder= orders.find(order=> order.id===orderId);
  const matchingProduct=products.find(product=> product.id===productId);
  const matchingProductItem=matchingOrder.products.find(productItem=> productItem.productId===productId);
  if (!matchingOrder || !matchingProduct || !matchingProductItem) {
    trackingHtmlElement='Order or product not found';
  }
  else {
    trackingHtmlElement.innerHTML=
    `
    <div class="order-tracking">
            <a class="back-to-orders-link link-primary" href="orders.html">
              View all orders
            </a>

            <div class="delivery-date">
              Arriving on Monday, June 13
            </div>

            <div class="product-info">
              ${matchingProduct.name}
            </div>

            <div class="product-info">
              Quantity: ${matchingProductItem.quantity}
            </div>

            <img class="product-image" src=${matchingProduct.image}>

            <div class="progress-labels-container">
              <div class="progress-label">
                Preparing
              </div>
              <div class="progress-label current-status">
                Shipped
              </div>
              <div class="progress-label">
                Delivered
              </div>
            </div>

            <div class="progress-bar-container">
              <div class="progress-bar"></div>
            </div>
          </div>
    `;
  }
}
