import {cart, addToCart, loadFromStorage} from "../../data/cart.js";

describe ('test suite: addToCart', ()=>{
  it ('adds new items to cart', ()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([]);
    });
    loadFromStorage();
    addToCart('d37a651a-d501-483b-aae6-a9659b0757a0',1);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual("d37a651a-d501-483b-aae6-a9659b0757a0");
    expect (cart[0].quantity).toEqual(1);
  })
  it ('adds existing items to cart',()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([{
      productId: "d37a651a-d501-483b-aae6-a9659b0757a0",
      quantity: 1,
      deliveryId: "1"
    }]);
    });
    loadFromStorage();
    addToCart('d37a651a-d501-483b-aae6-a9659b0757a0',1);
    expect (cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect (cart[0].quantity).toEqual(2);
    expect (cart[0].productId).toEqual("d37a651a-d501-483b-aae6-a9659b0757a0");
  })
})