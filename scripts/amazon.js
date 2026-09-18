import {cart} from '../data/cart.js';
import {products} from '../data/products.js';

let cartQuantity = Number(localStorage.getItem('cartQuantity')) || 0;
document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
let productsHtml = document.querySelector('.products-grid');
products.forEach((product) => {
  productsHtml.innerHTML += `
  <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars *10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents/100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
  `;
})


document.querySelectorAll('.js-add-to-cart-button')
  .forEach((button) => {
    button.addEventListener('click', () => {
      //const productId = button.dataset.productId; [Destructuring shortcut used]
      const {productId} = button.dataset;
      let quantityElement = document.querySelector(`.js-quantity-selector-${productId}`);
      const quantity = Number(quantityElement.value) || 1;
      let matchingItem;
      cart.forEach((cartItem) => {
        if (cartItem.productId===productId) {
          matchingItem = cartItem;
        }
        
      })
      if (matchingItem) {
           matchingItem.quantity+=quantity;
        }
      else {
        cart.push({
        //productId : productId, [Shorthand property used]
        //quantity : quantity
        productId,
        quantity
      })
      }
      
      
      let cartQuantity = 0;
      cart.forEach((cartItem) => {
        cartQuantity+=cartItem.quantity;
        
      })
      
      document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
      let addedToCartElement = document.querySelector(`.js-added-to-cart-${productId}`);
      addedToCartElement.classList.add("modified-added-to-cart");
    
      let timeoutId = setTimeout(() => {
        addedToCartElement.classList.remove("modified-added-to-cart");
      },2000);
       button.addEventListener('click', ()=> {
          clearTimeout(timeoutId);
          addedToCartElement.classList.add("modified-added-to-cart"); 
        })
        console.log(cart);
        localStorage.setItem('cart',JSON.stringify(cart));
        localStorage.setItem('cartQuantity', cartQuantity);
        
    })
    
  })


    