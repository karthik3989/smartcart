export let cart = JSON.parse(localStorage.getItem('cart')) || [];

export function removeItemsInCart(productId) {
  cart=cart.filter((cartItem)=> {
    return cartItem.productId!==productId;
  })
}