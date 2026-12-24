import { products, loadProducts, loadProductsFetch } from "./products.js";
import { cart, removeItemsInCart, saveToStorage, updateDeliveryOption, loadCart } from "./cart.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {deliveryOptions} from "../data/deliveryOption.js";
import {renderOrderSummary} from "./orderSummary.js"
import { renderCheckoutHeader } from "../scripts/checkoutHeader.js";
import { formatCurrency } from "../utils/money.js";
//import "./cart-class.js";

async function loadPage(){

  try{
    await loadProductsFetch();
    await new Promise((resolve,reject)=>{
      //throw 'error';
      loadCart(()=>{
        //reject('error');
        resolve();
      })
    })
  }

  catch(error){
    console.log('Unexpected error.Please try again later');
  }

  renderDeliveryOption();
}
loadPage();
/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    })
  })
]).then((values)=>{
  //console.log(values);
  renderDeliveryOption();
})
*/

/*
loadProducts(()=>{
  renderDeliveryOption();
});
*/

/*
new Promise((resolve)=>{
  loadProducts(()=>{
    resolve();
  });
}).then(()=>{
  return new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    })
  })
}).then(()=>{
  renderDeliveryOption();
})
*/


export function renderCheckoutItems(){
  let matchingItem;
  let checkoutHtmlElement = document.querySelector('.js-checkout-html');
  checkoutHtmlElement.innerHTML='';
  cart.forEach((cartItem) => {
    products.forEach((product)=>{
      if(cartItem.productId===product.id) {
        matchingItem=cartItem;
        let deliveryOption;
        if (matchingItem) {
          deliveryOptions.forEach((option)=>{
            if (matchingItem.deliveryOptionId==option.id) {
              deliveryOption=option;
            }
          })
          const today=dayjs();
          const deliveryDay=today.add(deliveryOption.deliveryDays,'day');
          const dateString=deliveryDay.format('dddd, MMMM D');
        checkoutHtmlElement.innerHTML += `<div class="cart-item-container js-cart-item-container js-cart-item-container-${product.id}">
          <div class="delivery-date">
            Delivery date: ${dateString}
          </div>

          <div class="cart-item-details-grid">
            <img class="product-image"
              src=${product.image}>

            <div class="cart-item-details">
              <div class="product-name js-product-name-${product.id}">
                ${product.name}
              </div>
              <div class="product-price js-product-price-${product.id}">
                ${product.getPrice()}
              </div>
              <div class="product-quantity js-product-quantity-${product.id}">
                <span>
                  Quantity: <span class="quantity-label js-quantity-${product.id}">${cartItem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary js-update-button js-update-${product.id}" data-product-id=${product.id}>
                  Update
                </span>
                <input class="quantity-input js-quantity-input js-quantity-input-${product.id}" data-product-id=${product.id}>
                <span class="save-quantity-link link-primary js-save-button" data-product-id=${product.id}>Save</span>
                <span class="delete-quantity-link link-primary js-delete-button js-delete-link-${product.id}" data-product-id=${product.id}>
                  Delete
                </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliveryOptionsHTML(product)}
              
            </div>
          </div>
        </div>`
        }
      }
    })
  });
}

function makeDeleteInteractive() {
  document.querySelectorAll('.js-delete-button')
    .forEach((button) => {
      button.addEventListener('click', ()=> {
        
        removeItemsInCart(button.dataset.productId);
        saveToStorage();
        renderCheckoutItems();
        makeDeleteInteractive();
        makeUpdateInteractive();
        renderCheckoutHeader();
        renderOrderSummary();
        renderDeliveryOption();
      })
    })
}

function makeSaveInteractive() {
  document.querySelectorAll('.js-save-button')
  .forEach((button)=>{
    button.addEventListener('click', ()=>{
      document.querySelector(`.js-cart-item-container-${button.dataset.productId}`).classList.remove("is-editing-quantity");
      document.querySelector(`.js-update-${button.dataset.productId}`).classList.remove("is-hiding");
      document.querySelector(`.js-quantity-${button.dataset.productId}`).classList.remove("is-hiding");
      cart.forEach((cartItem)=> {
        if (cartItem.productId===button.dataset.productId) {
          let inputValue=Number(document.querySelector(`.js-quantity-input-${button.dataset.productId}`).value);
          if (inputValue>0 && inputValue<1000) {
            cartItem.quantity=inputValue;
          }
        }
          
      })
      renderCheckoutItems();
      renderCheckoutHeader();
      makeUpdateInteractive();
      renderOrderSummary();
      renderDeliveryOption();
      saveToStorage();
    })
  })
}

function makeUpdateInteractive() {
  document.querySelectorAll('.js-update-button')
  .forEach((button)=>{
    button.addEventListener('click', ()=>{
      document.querySelector(`.js-cart-item-container-${button.dataset.productId}`).classList.add("is-editing-quantity");
      document.querySelector(`.js-update-${button.dataset.productId}`).classList.add("is-hiding");
      document.querySelector(`.js-quantity-${button.dataset.productId}`).classList.add("is-hiding");
    })
  })
  makeSaveInteractive();
  makeEnterInteractive();
  makeDeleteInteractive();
}

function makeEnterInteractive() {
  document.querySelectorAll('.js-quantity-input')
    .forEach((inputBox)=>{
    inputBox.addEventListener('keydown', (event)=>{
      if (event.key==="Enter") {
        document.querySelector(`.js-cart-item-container-${inputBox.dataset.productId}`).classList.remove("is-editing-quantity");
        document.querySelector(`.js-update-${inputBox.dataset.productId}`).classList.remove("is-hiding");
        document.querySelector(`.js-quantity-${inputBox.dataset.productId}`).classList.remove("is-hiding");
        cart.forEach((cartItem)=> {
          if (cartItem.productId===inputBox.dataset.productId) {
            let inputValue=Number(document.querySelector(`.js-quantity-input-${inputBox.dataset.productId}`).value);
            if (inputValue>0 && inputValue<1000) {
              cartItem.quantity=inputValue;
            }
          }
            
        })
        renderCheckoutItems();
        renderCheckoutHeader();
        makeUpdateInteractive();
        renderOrderSummary();
        renderDeliveryOption();
        saveToStorage();
      }
    })
  })
}

function deliveryOptionsHTML(product){
  let html='';
  let matchingItem;
  cart.forEach((cartItem)=>{
    if(cartItem.productId===product.id) {
      matchingItem=cartItem;
    }
  })
  deliveryOptions.forEach((deliveryOption)=>{
    const today=dayjs();
    const deliveryDay=today.add(deliveryOption.deliveryDays,'day');
    const dateString=deliveryDay.format('dddd, MMMM D');
    const priceString=deliveryOption.priceCents===0?'FREE':`$${formatCurrency(deliveryOption.priceCents)} -`;
    function isChecked(){
      if (matchingItem.deliveryOptionId===deliveryOption.id) {
        return 'checked';
      }
      else {
        return '';
      }
    }
    html+=
    `
    <div class="delivery-option js-delivery-option js-delivery-option-${product.id}-${deliveryOption.id}" data-product-id="${product.id}" data-delivery-option-id="${deliveryOption.id}">
      <input type="radio" ${isChecked()}
        class="delivery-option-input js-delivery-option-input-${product.id}-${deliveryOption.id}"
        name="delivery-option-${product.id}">
      <div>
        <div class="delivery-option-date">
          ${dateString}
        </div>
        <div class="delivery-option-price">
          ${priceString} Shipping
        </div>
      </div>
    </div>
    `
  });
  return html;
}



export function renderDeliveryOption() {
  renderCheckoutItems();
  makeUpdateInteractive();
  renderCheckoutHeader();
  renderOrderSummary();

  document.querySelectorAll('.js-delivery-option')
  .forEach((element)=>{
    element.addEventListener('click',()=>{
      const {productId, deliveryOptionId} = element.dataset;
      updateDeliveryOption(productId,deliveryOptionId);
      renderDeliveryOption();
    })
  })
}

