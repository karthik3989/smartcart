import {cart, calculateCartQuantity, addToCart} from '../data/cart.js';
import {products, loadProducts} from '../data/products.js';
import { formatCurrency } from '../utils/money.js';

loadProducts(renderProductsGrid);

function renderProductsGrid(){

  let cartQuantity = calculateCartQuantity();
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
                src="images/ratings/rating-${product.getStarRating()}.png">
              <div class="product-rating-count link-primary">
                ${product.rating.count}
              </div>
            </div>

            <div class="product-price">
              ${product.getPrice()}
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

            ${product.extraInfoHtml()}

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
        addToCart(productId,quantity);
        
        
        cartQuantity= calculateCartQuantity();
        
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
          
      })
      
    })
}
