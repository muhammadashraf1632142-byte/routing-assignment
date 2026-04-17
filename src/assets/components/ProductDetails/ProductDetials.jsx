import React from 'react'

export default function ProductDetials({ product, del, increment }) {
  if (!product) return <div>No product found</div>;
const { name, price, description ,id} = product;
  return (
    <div className="my-3 mx-auto g-1 w-25 p-3 border rounded">
      <h2>{name}</h2>
      <p>Price: ${price}</p>
      <p>{description}</p>
      <button onClick={del} className='w-100 bg-danger mb-1 text-white rounded border-0 p-1'>Remove from Cart</button>
      <button onClick={increment} className='w-100 bg-success text-white rounded border-0 p-1'>ADD to Cart</button>
    </div>
  )
}
