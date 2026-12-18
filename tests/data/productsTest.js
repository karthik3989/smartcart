import { products, Product, Clothing, Appliance } from "../../data/products.js";
describe ('test suite: product class', ()=>{
  it ('creates new objects from product class', ()=>{
    let object1=new Product({
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      stars: 4.5,
      count: 87
    },
    priceCents: 1090,
    keywords: [
      "socks",
      "sports",
      "apparel"
    ]
  });
  expect (object1.id).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
  expect (object1.image).toEqual("images/products/athletic-cotton-socks-6-pairs.jpg");
  expect (object1.name).toEqual("Black and Gray Athletic Cotton Socks - 6 Pairs");
  expect (object1.priceCents).toEqual(1090);
  expect (object1.getStarRating()).toEqual('45');
  expect (object1.getPrice()).toEqual('$10.90');
  expect (object1.extraInfoHtml()).toEqual('');
  })
})

describe ('test suite: clothing class', ()=>{
  it ('creates new objects from clothing class', ()=>{
    let object2= new Clothing({
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56
    },
    priceCents: 799,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  });
  expect (object2.id).toEqual("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");
  expect (object2.image).toEqual("images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg");
  expect (object2.name).toEqual("Adults Plain Cotton T-Shirt - 2 Pack");
  expect (object2.priceCents).toEqual(799);
  expect (object2.getStarRating()).toEqual('45');
  expect (object2.getPrice()).toEqual('$7.99');
  expect (object2.extraInfoHtml()).toContain('Size chart');
  })
})

describe ('test suite: appliance class', ()=>{
  it ('creates new objects from appliance class', ()=>{
    let object3= new Appliance({
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197
    },
    priceCents: 1899,
    keywords: [
      "toaster",
      "kitchen",
      "appliances"
    ],
    type: "appliance",
    instructionsLink: "images/appliance-instructions.png",
    warrantyLink: "images/appliance-warranty.png"
  });
  expect (object3.id).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add");
  expect (object3.image).toEqual("images/products/black-2-slot-toaster.jpg");
  expect (object3.name).toEqual("2 Slot Toaster - Black");
  expect (object3.priceCents).toEqual(1899);
  expect (object3.getStarRating()).toEqual('50');
  expect (object3.getPrice()).toEqual('$18.99');
  expect (object3.extraInfoHtml()).toContain('Instructions');
  expect (object3.extraInfoHtml()).toContain('Warranty');
  })
})