import { renderCheckoutHeader } from "../../scripts/checkoutHeader.js";
import { renderCheckoutItems, renderDeliveryOption } from "../../data/checkout.js";
import {cart, loadFromStorage} from "../../data/cart.js";
import { loadProducts, loadProductsFetch, products } from "../../data/products.js";
import { formatCurrency } from "../../utils/money.js";
import { renderOrderSummary } from "../../data/orderSummary.js";

describe ("test suite: renderCheckoutItems",()=>{
  let productId1="54e0eccd-8f36-462b-b68a-8182611d9add";
  let productId2="15b6fc6f-327a-4ec4-896f-486349e85a3d";
  function checkProductNameAndPrice(productId){
      products.forEach((product)=>{
      if (product.id===productId) {
        let productName=product.name;
        let productPrice=product.priceCents;
        expect (document.querySelector(`.js-product-name-${productId}`).innerText).toEqual(productName);
        expect (document.querySelector(`.js-product-price-${productId}`).innerHTML).toContain(`$${formatCurrency(productPrice)}`);
      }
    })
    }
    beforeAll((done)=>{
      loadProductsFetch().then(()=>{
        done();
      })
    })
  beforeEach(()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([
        {
        productId: productId1,
        quantity: 1,
        deliveryOptionId: "1"
        },
        {
          productId: productId2,
          quantity: 2,
          deliveryOptionId: "1"
        }
      ]);
    });
    loadFromStorage();
    renderCheckoutHeader();
    renderCheckoutItems();
  })
  afterEach(()=>{
    document.querySelector('.js-checkout-html').innerHTML='';
    document.querySelector('.js-checkout-header-middle-section').innerHTML='';
    document.querySelector('.js-payment-summary').innerHTML='';
  })
  it ("adds cart items to checkout",()=>{
    expect (document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
    expect (document.querySelector(`.js-product-quantity-${productId1}`).innerText).toContain("Quantity: 1");
    expect (document.querySelector(`.js-product-quantity-${productId2}`).innerText).toContain("Quantity: 2");
    checkProductNameAndPrice(productId1);
    checkProductNameAndPrice(productId2);
  });
  it ("removes cart item from checkout", ()=>{
    renderDeliveryOption();
    document.querySelector(`.js-delete-link-${productId1}`).click();
    expect (document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    expect (cart.length).toEqual(1);
    expect (document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);
    expect (document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);
    expect (cart.length).toEqual(1);
    expect (cart[0].productId).toEqual(productId2);
  })
  it ('updates delivery option',()=>{
    renderDeliveryOption();
    renderOrderSummary();
    document.querySelector(`.js-delivery-option-${productId1}-3`).click();
    expect (document.querySelector(`.js-delivery-option-input-${productId1}-3`).checked).toEqual(true);
    expect (cart.length).toEqual(2);
    expect(cart[0].productId).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add");
    expect (cart[0].deliveryOptionId).toEqual("3");
    expect (document.querySelector('.js-payment-summary-money').innerHTML).toEqual('$77.97');
    expect (document.querySelector('.js-payment-summary-shipping').innerHTML).toEqual('$9.99');
  })
});
