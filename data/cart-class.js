class Cart {
  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey=localStorageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || 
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

  addToCart(productId,quantity){
    let matchingItem;
    this.cartItems.forEach((cartItem) => {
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
      this.cartItems.push({
      //productId : productId, [Shorthand property used]
      //quantity : quantity
      productId,
      quantity,
      deliveryOptionId: "1"
    })
    }
    this.saveToStorage();
  }

  removeItemsInCart(productId) {
    let newCart=[];
    this.cartItems.forEach((cartItem)=>{
      if (cartItem.productId!==productId) {
        newCart.push(cartItem);
      }
    })
    cart=newCart;
    this.saveToStorage();
  }

  calculateCartQuantity() {
    let cartQuantity=0;
    this.cartItems.forEach((cartItem)=>{
    cartQuantity+=cartItem.quantity;
    })
    return cartQuantity;
  }

  updateDeliveryOption(productId,deliveryOptionId) {
    let matchingItem;
    this.cartItems.forEach((cartItem) => {
      if ((deliveryOptionId!=='1') && (deliveryOptionId!=='2') && (deliveryOptionId!=='3')) {
        return;
      }
      if (productId!==cartItem.productId) {
        return;
      }
      else if (cartItem.productId===productId) {
        matchingItem = cartItem;
        matchingItem.deliveryOptionId=deliveryOptionId;
        this.saveToStorage();
      }
      
    })
  }

  saveToStorage() {
    localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems));
  }
}


const cart=new Cart('cart-oop');
const businessCart=new Cart('cart-business');

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);
