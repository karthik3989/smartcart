import { formatCurrency } from "../utils/money.js";
import { products, loadProductsFetch } from "./products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

export const orders=JSON.parse(localStorage.getItem('orders')) || [];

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
  renderOrders();
  
}
loadPage();

function renderOrders(){
  
  let ordersGridHtmlElement=document.querySelector('.js-orders-grid');
  ordersGridHtmlElement.innerHTML='';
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
              <button class="buy-again-button button-primary">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          `
        }
      })
  })
            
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
  })
}



/*
const orderDate=orders[0].orderTime;
const orderDateFormat=dayjs(orders[1].orderTime).format("MMMM D");
const deliveryDate=dayjs(orders[1].orderTime).add(7,'day');
const deliveryDateFormat=dayjs(deliveryDate).format("MMMM D")


console.log(orders[0].id);
console.log(orders[0].orderTime);
console.log(dayjs("2026-12-23T12:14:54.157Z").format("MMMM D"));
console.log(dayjs(orderDate).format("MMMM D"));
console.log(dayjs(orders[1].orderDate).format("MMMM D"));
console.log(formatCurrency(orders[0].totalCostCents));
console.log(orders[0].products[0].estimatedDeliveryTime);
console.log(orders[0].products[0].quantity);
console.log(orders[1].id);
console.log(orderDate);
console.log(deliveryDate);
console.log(deliveryDateFormat);
*/