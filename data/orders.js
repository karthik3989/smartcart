import { formatCurrency } from "../utils/money.js";
import { calculateCartQuantity, addToCart } from "./cart.js";
import { products, loadProductsFetch } from "./products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

export const orders=JSON.parse(localStorage.getItem('orders')) || [];


export function showCartQuantity(){
  let cartQuantity = calculateCartQuantity();
  let cartQuantityElement=document.querySelector('.js-cart-quantity');
  if (cartQuantityElement) {
    cartQuantityElement.innerHTML=cartQuantity;
  }
}


export function addOrder(order){
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage(){
  localStorage.setItem('orders', JSON.stringify(orders));
}

console.log(orders);


async function loadPage(){

  try{
    await loadProductsFetch();
  }

  catch(error){
    console.log('Unexpected error.Please try again later');
  }
  showCartQuantity();
  renderOrders();
  makeBuyAgainInteractive();
  
}
loadPage();

function renderOrders(){
  
  let ordersGridHtmlElement=document.querySelector('.js-orders-grid');
  if (ordersGridHtmlElement){
    ordersGridHtmlElement.innerHTML='';
  }
  orders.forEach((order)=>{
    let orderHtmlElement='';
    order.products.forEach((productItem)=>{
      products.forEach((product)=>{
        if(productItem.productId===product.id) {
          orderHtmlElement+=`
            <div class="product-image-container">
              <img src=${product.image}>
            </div>

            <div class="product-details">
              <div class="product-name">
                ${product.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${dayjs(productItem.estimatedDeliveryTime).format('MMMM D')}
              </div>
              <div class="product-quantity">
                Quantity: ${productItem.quantity}
              </div>
              <button class="buy-again-button js-buy-again-${product.id} button-primary" data-product-id=${product.id} data-order-id=${order.id}>
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
              <div class="added-to-cart js-added-to-cart-${product.id}">
                <img src="images/icons/checkmark.png">
                Added
              </div>
            </div>

            <div class="product-actions">
              <a href="tracking.html?orderId=${order.id}&productId=${productItem.productId}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          `
        }
      })
  })
    if (ordersGridHtmlElement) {
      ordersGridHtmlElement.innerHTML+=`
      <div class="order-container js-order-container-${order.id}">
              
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${dayjs(order.orderTime).format("MMMM D")}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid js-order-details-grid-${order.id}">
          ${orderHtmlElement}
          
        </div>
      </div>
    `;
    }        
    
  })
}

function makeBuyAgainInteractive(){
  document.querySelectorAll('.buy-again-button')
  .forEach((button)=>{
    //let timeoutId;
    button.addEventListener('click',()=>{
      console.log(button.dataset.productId);
  
      //addToCart(`${button.dataset.productId}`,1);
      orders.forEach((order)=>{
        if (order.id==button.dataset.orderId) {
          order.products.forEach((productItem)=>{
          if (productItem.productId===button.dataset.productId) {
            addToCart(button.dataset.productId, productItem.quantity);
          }
        })
        }
        
      });
      showCartQuantity();
      let addedToCartElement = document.querySelector(`.js-order-container-${button.dataset.orderId} .js-added-to-cart-${button.dataset.productId}`);
        addedToCartElement.classList.add("modified-added-to-cart");

        //clearTimeout(timeoutId);
      
        /*timeoutId = setTimeout(() => {
          addedToCartElement.classList.remove("modified-added-to-cart");
        },2000);
        */
        window.location.href='checkout.html';
    })
  })
}


