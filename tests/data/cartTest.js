import {cart, addToCart, loadFromStorage, removeItemsInCart, updateDeliveryOption} from "../../data/cart.js";

let productId1="54e0eccd-8f36-462b-b68a-8182611d9add";
let productId2="15b6fc6f-327a-4ec4-896f-486349e85a3d";

describe ('test suite: addToCart', ()=>{
  beforeEach(()=>{
    spyOn(localStorage,'setItem');
  })
  it ('adds new items to cart', ()=>{
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([]);
    });
    loadFromStorage();
    addToCart('d37a651a-d501-483b-aae6-a9659b0757a0',1);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual("d37a651a-d501-483b-aae6-a9659b0757a0");
    expect (cart[0].quantity).toEqual(1);
    expect (localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId: "d37a651a-d501-483b-aae6-a9659b0757a0",
      quantity: 1,
      deliveryOptionId: "1"
    }]));
    
  })
  it ('adds existing items to cart',()=>{
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([{
      productId: "d37a651a-d501-483b-aae6-a9659b0757a0",
      quantity: 1,
      deliveryOptionId: "1"
    }]);
    });
    loadFromStorage();
    addToCart('d37a651a-d501-483b-aae6-a9659b0757a0',1);
    expect (cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect (cart[0].quantity).toEqual(2);
    expect (cart[0].productId).toEqual("d37a651a-d501-483b-aae6-a9659b0757a0");
    expect (localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId: "d37a651a-d501-483b-aae6-a9659b0757a0",
      quantity: 2,
      deliveryOptionId: "1"
    }]));
  })
})

describe ('Test suite: Remove from cart', ()=>{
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
  })
  afterEach(()=>{
    expect (localStorage.setItem).toHaveBeenCalledTimes(1);
  })
  it ('removes existing items from cart', ()=>{
    removeItemsInCart(productId1);
    expect (cart.length).toEqual(1);
    expect (cart[0].productId).toEqual("15b6fc6f-327a-4ec4-896f-486349e85a3d");
    expect (cart[0].quantity).toEqual(2);
    expect (localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 2,
      deliveryOptionId: "1"
    }]));
  })
  it ('does nothing for non existing items',()=>{
    removeItemsInCart("36c64692-677f-4f58-b5ec-0dc2cf109e27");
    expect (cart.length).toEqual(2);
    expect (cart[0].productId).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add");
    expect (cart[0].quantity).toEqual(1);
    expect (localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
      quantity: 1,
      deliveryOptionId: "1"
    },
    {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 2,
      deliveryOptionId: "1"
    }]));
  })
});

describe ('test suite: update delivery option',()=>{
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
  })
  it ('updates delivery option for a product',()=>{
    updateDeliveryOption(productId1,'3');
    expect (cart[0].deliveryOptionId).toEqual('3');
    expect (localStorage.setItem).toHaveBeenCalledTimes(1);
  })
  it ('returns for product which is not in cart', ()=>{
    updateDeliveryOption("36c64692-677f-4f58-b5ec-0dc2cf109e27",1);
    expect (cart[0].deliveryOptionId).toEqual('1');
    expect (cart[0].deliveryOptionId).toEqual('1');
    expect (localStorage.setItem).toHaveBeenCalledTimes(0);
  })
  it ('returns for incorrect delivery id ', ()=>{
    updateDeliveryOption(productId1,'4');
    expect (cart[0].deliveryOptionId).toEqual('1');
    expect (cart[0].deliveryOptionId).toEqual('1');
    expect (localStorage.setItem).toHaveBeenCalledTimes(0);
  })
})