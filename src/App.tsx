
import { useState } from 'react'
import './App.css'
import CartComponent from './components/CartComponent'
import type { ProductType } from './types/ProductType'
// const productList: ProductType[] = [{
//   id: 1,
//   pic: "https://placehold.co/400",
//   description: "Cadbury Dairy Milk Chocolate Bar 52g",
//   price: 20,
//   isNew: true,
// }, {
//   id: 2,
//   pic: "https://placehold.co/400",
//   description: "Cadbury Dairy Milk Chocolate Bar 52g",
//   price: 40,
//   isNew: true,
// }, {
//   id: 3,
//   pic: "https://placehold.co/400",
//   description: "Cadbury Dairy Milk Chocolate Bar 52g",
//   price: 30,
//   isNew: false,
// }, {
//   id: 4,
//   pic: "https://placehold.co/400",
//   description: "Cadbury Dairy Milk Chocolate Bar 52g",
//   price: 50,
// },]
function App() {
  const [product, setProduct] = useState<ProductType[]>([])

  async function fetchProducts() {
    const response = await fetch('data.json');
    const data = await response.json();
    setProduct(data);
    console.log("fetch Products")

  }

  return (
    <>
      <button onClick={fetchProducts} className='bg-blue-500 p-2 px-4'>Fetch Products</button>
      <CartComponent product={product} />
    </>
  )
}

export default App
