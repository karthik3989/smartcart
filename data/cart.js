
export let cart;

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart')) || 
[{
  productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
  quantity: 2,
  deliveryOptionId: "1"
},
{
  productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
  quantity: 3,
  deliveryOptionId: "2"
}];
}

loadFromStorage();

export function addToCart(productId,quantity){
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
    if (!quantity) {
    quantity=1;
    }
    cart.push({
    //productId : productId, [Shorthand property used]
    //quantity : quantity
    productId,
    quantity,
    deliveryOptionId: "1"
  })
  }
  saveToStorage();
}

export function clearCart() {
  cart=[];
}
export function removeItemsInCart(productId) {
  let newCart=[];
  cart.forEach((cartItem)=>{
    if (cartItem.productId!==productId) {
      newCart.push(cartItem);
    }
  })
  cart=newCart;
  saveToStorage();
}

export function calculateCartQuantity() {
  let cartQuantity=0;
  cart.forEach((cartItem)=>{
  cartQuantity+=cartItem.quantity;
  })
  return cartQuantity;
}


export function saveToStorage() {
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function updateDeliveryOption(productId,deliveryOptionId) {
  let matchingItem;
  cart.forEach((cartItem) => {
    if ((deliveryOptionId!=='1') && (deliveryOptionId!=='2') && (deliveryOptionId!=='3')) {
      return;
    }
    if (productId!==cartItem.productId) {
      return;
    }
    else if (cartItem.productId===productId) {
      matchingItem = cartItem;
      matchingItem.deliveryOptionId=deliveryOptionId;
      saveToStorage();
    }
    
  })
}

export function loadCart(fun){
  const xhr= new XMLHttpRequest();
  xhr.addEventListener('load', ()=>{
    console.log(xhr.response);
    fun();
  })
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}
 