import { products } from "./products.js";
let cart = [{
  productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
  quantity:2
},
{
  productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
  quantity:1
},
{
  productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
  quantity:1
}];

//adding items to cart
addItemsInCart();

makeDeleteInteractive();

function removeItemsInCart(button) {
  cart=cart.filter((cartItem)=> {
      return cartItem.productId!==button.dataset.productId;
  })

}


//make all delete buttons onclick interactive
function makeDeleteInteractive () {
document.querySelectorAll('.js-delete-button')
  .forEach((button) => {
    button.addEventListener('click', ()=> {
      
      removeItemsInCart(button);
      addItemsInCart();
      makeDeleteInteractive();

      console.log(cart);
    })
  })
}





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
                      Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                      Update
                    </span>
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
}


