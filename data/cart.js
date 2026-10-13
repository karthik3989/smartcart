export let cart = JSON.parse(localStorage.getItem('cart')) || [];

 export function removeItemsInCart(productId) {
  let newCart=[];
  cart.forEach((cartItem)=>{
    if (cartItem.productId!==productId) {
      newCart.push(cartItem);
    }
  })
  cart=newCart;
 }

 export function calculateCartQuantity() {
  let cartQuantity=0;
  cart.forEach((cartItem)=>{
  cartQuantity+=cartItem.quantity;
  })
  return cartQuantity;
 }