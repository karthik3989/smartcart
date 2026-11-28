import { renderCheckoutHeader } from "../../scripts/checkoutHeader.js";
import { renderCheckoutItems, renderDeliveryOption } from "../../data/checkout.js";
import {cart, loadFromStorage} from "../../data/cart.js";

describe ("test suite: renderCheckoutItems",()=>{
  let productId1="54e0eccd-8f36-462b-b68a-8182611d9add";
    let productId2="15b6fc6f-327a-4ec4-896f-486349e85a3d";
  beforeEach(()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([
        {
        productId: productId1,
        quantity: 1,
        deliveryId: "1"
        },
        {
          productId: productId2,
          quantity: 2,
          deliveryId: "1"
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
});