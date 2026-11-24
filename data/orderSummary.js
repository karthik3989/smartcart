import {cartQuantity} from "./checkout.js";
import { cart, calculateCartQuantity } from "./cart.js";
import { products } from "./products.js";


let matchingItem;
export let itemsCost=0;
export let shippingCost=0;
cart.forEach((cartItem) => {
  products.forEach((product)=>{
    if (cartItem.productId===product.id) {
      matchingItem=cartItem;
      itemsCost+=matchingItem.quantity*product.priceCents;
      if (matchingItem.deliveryId==="1") {
        shippingCost+=0;
      }
      else if (matchingItem.deliveryId==="2") {
        shippingCost+=499;
      }
      else if (matchingItem.deliveryId==="3") {
        shippingCost+=999;
      }
    }
  })
});


