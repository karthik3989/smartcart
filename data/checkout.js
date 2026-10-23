import { products } from "./products.js";
import { cart, removeItemsInCart, calculateCartQuantity } from "./cart.js";



//adding items to cart
addItemsInCart();






//make all delete buttons onclick interactive
function makeDeleteInteractive() {
document.querySelectorAll('.js-delete-button')
  .forEach((button) => {
    button.addEventListener('click', ()=> {
      
      removeItemsInCart(button.dataset.productId);
      addItemsInCart();
      makeDeleteInteractive();
      updateCartQuantity();
      console.log(cart);
    })
  })
}

makeDeleteInteractive();



function addItemsInCart() {
  let checkoutHtmlElement = document.querySelector('.js-checkout-html');
  checkoutHtmlElement.innerHTML='';
  
  cart.forEach((cartItem) => {
    products.forEach((product) => {
      if (cartItem.productId===product.id) {
      checkoutHtmlElement.innerHTML += `<div class="cart-item-container js-cart-item-container-${product.id}">
              <div class="delivery-date">
                Delivery date: Tuesday, June 21
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src=${product.image}>

                <div class="cart-item-details">
                  <div class="product-name">
                    ${product.name}
                  </div>
                  <div class="product-price">
                    ${(product.priceCents/100).toFixed(2)}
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
                  <div class="delivery-option">
                    <input type="radio" checked
                      class="delivery-option-input"
                      name="delivery-option-${product.id}">
                    <div>
                      <div class="delivery-option-date">
                        Tuesday, June 21
                      </div>
                      <div class="delivery-option-price">
                        FREE Shipping
                      </div>
                    </div>
                  </div>
                  <div class="delivery-option">
                    <input type="radio"
                      class="delivery-option-input"
                      name="delivery-option-${product.id}">
                    <div>
                      <div class="delivery-option-date">
                        Wednesday, June 15
                      </div>
                      <div class="delivery-option-price">
                        $4.99 - Shipping
                      </div>
                    </div>
                  </div>
                  <div class="delivery-option">
                    <input type="radio"
                      class="delivery-option-input"
                      name="delivery-option-${product.id}">
                    <div>
                      <div class="delivery-option-date">
                        Monday, June 13
                      </div>
                      <div class="delivery-option-price">
                        $9.99 - Shipping
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>`
    }
    })
  });
  localStorage.setItem('cart',JSON.stringify(cart));
}



function updateCartQuantity() {
const cartQuantity=calculateCartQuantity();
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
      addItemsInCart();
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
    addItemsInCart();
    calculateCartQuantity();
    updateCartQuantity();
    makeUpdateInteractive(); 
  }
})
})
}

