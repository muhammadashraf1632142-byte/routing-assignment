import ProductDetials from "./../ProductDetails/ProductDetials";
import React, { useState } from "react";
export default function ALLDetails() {
  const [products, setProducts] = useState([
    {
      id: 2,
      name: "product1",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 3,
      name: "product2",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 4,
      name: "product3",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 5,
      name: "product4",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 6,
      name: "product5",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 7,
      name: "product6",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 8,
      name: "product7",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 9,
      name: "product9",
      price: 100000,
      description: "This is the best product in the world",
    },
    {
      id: 1,
      name: "product8",
      price: 100000,
      description: "This is the best product in the world",
    },
  ]);
  function del(id) {
    setProducts(products.filter((i) => i.id !== id));
  }
  function increment(id) {
    setProducts(
        products.map((i) => (i.id === id ? { ...i, price: i.price + 1 } : i)),
    );
  }
  return (
    <>
      <h1 className="text-center bg-danger-subtle mt-5 text-body-secondary ">ALL PRODUCTS</h1>
      <div className="d-flex gap-2 flex-wrap justify-content-center align-items-start">
        {products.map((i) => (
          <ProductDetials product={i} key={i.id} del={() => del(i.id)} increment={() => increment(i.id)}
          />
          
        ))}
      </div>
    </>
  );
}
