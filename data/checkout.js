import { products } from "./products.js";
import { cart, removeItemsInCart, calculateCartQuantity, saveToStorage, updateDeliveryOption } from "./cart.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {deliveryOptions} from "../data/deliveryOption.js";
import {itemsCost, shippingCost} from "./orderSummary.js"



export const cartQuantity=calculateCartQuantity();
function renderDeliveryOption(){
  //adding items to cart
  addItemsToCart();

  //make all delete buttons onclick interactive
  makeDeleteInteractive();


  function makeDeleteInteractive() {
  document.querySelectorAll('.js-delete-button')
    .forEach((button) => {
      button.addEventListener('click', ()=> {
        
        removeItemsInCart(button.dataset.productId);
        addItemsToCart();
        makeDeleteInteractive();
        updateCartQuantity();
        console.log(cart);
      })
    })
  }



  function addItemsToCart() {
    let checkoutHtmlElement = document.querySelector('.js-checkout-html');
    checkoutHtmlElement.innerHTML='';
    
    cart.forEach((cartItem) => {
      products.forEach((product) => {
        if (cartItem.productId===product.id) {
          deliveryOptions.forEach((deliveryOption)=>{
            if (deliveryOption.id===cartItem.deliveryId) {
              let selectedOption=deliveryOption;
              const today=dayjs();
              const deliveryDay=today.add(selectedOption.deliveryDays,'day');
              const dateString=deliveryDay.format('dddd, MMMM D');

          
        checkoutHtmlElement.innerHTML += `<div class="cart-item-container js-cart-item-container-${product.id}">
                <div class="delivery-date">
                  Delivery date: ${dateString}
                </div>

                <div class="cart-item-details-grid">
                  <img class="product-image"
                    src=${product.image}>

                  <div class="cart-item-details">
                    <div class="product-name">
                      ${product.name}
                    </div>
                    <div class="product-price">
                      $${(product.priceCents/100).toFixed(2)}
                    </div>
                    <div class="product-quantity">
                      <span>
                        Quantity: <span class="quantity-label js-quantity-${product.id}">${cartItem.quantity}</span>
                      </span>
                      <span class="update-quantity-link link-primary js-update-button js-update-${product.id}" data-product-id=${product.id}>
                        Update
                      </span>
                      <input class="quantity-input js-quantity-input js-quantity-input-${product.id}" data-product-id=${product.id}>
                      <span class="save-quantity-link link-primary js-save-button" data-product-id=${product.id}>Save</span>
                      <span class="delete-quantity-link link-primary js-delete-button" data-product-id=${product.id}>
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
          })
      }
      })
    });
    localStorage.setItem('cart',JSON.stringify(cart));
  }


  function updateCartQuantity() {
  
  document.querySelector('.js-checkout-header-middle-section').innerHTML=`Checkout (<a class="return-to-home-link"
              href="amazon.html">${cartQuantity}</a>)`;
  localStorage.setItem('cartQuantity', cartQuantity);
  }

  updateCartQuantity();
  makeUpdateInteractive();
  makeSaveInteractive();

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
        addItemsToCart();
        calculateCartQuantity();
        updateCartQuantity();
        makeUpdateInteractive();
      })
    })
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
      addItemsToCart();
      calculateCartQuantity();
      updateCartQuantity();
      makeUpdateInteractive(); 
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
      const priceString=deliveryOption.priceCents===0?'FREE':`$${(deliveryOption.priceCents/100).toFixed(2)} -`;
      function isChecked(){
        if (matchingItem.deliveryId===deliveryOption.id) {
          return 'checked';
        }
        else {
          return '';
        }
      }
      html+=
      `
      <div class="delivery-option js-delivery-option" data-product-id="${product.id}" data-delivery-option-id="${deliveryOption.id}">
        <input type="radio" ${isChecked()}
          class="delivery-option-input"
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

  document.querySelectorAll('.js-delivery-option')
    .forEach((element)=>{
      element.addEventListener('click',()=>{
        const {productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId,deliveryOptionId);
        renderDeliveryOption();
        })
    })
}

renderDeliveryOption();
renderOrderSummary();

function renderOrderSummary() {
  const totalBeforeTax=itemsCost+shippingCost;
  const taxAmount=Math.round(totalBeforeTax*0.1);
  const totalAmount=totalBeforeTax+taxAmount;
  document.querySelector('.js-payment-summary').innerHTML=`
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div class="js-payment-summary-cart-items">Items (${cartQuantity}):</div>
      <div class="payment-summary-money">$${(itemsCost/100).toFixed(2)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">$${(shippingCost/100).toFixed(2)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">$${(totalBeforeTax/100).toFixed(2)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">${(taxAmount/100).toFixed(2)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">$${(totalAmount/100).toFixed(2)}</div>
    </div>

    <button class="place-order-button button-primary">
      Place your order
    </button>
  `
}