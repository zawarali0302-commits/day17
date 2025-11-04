import { useState } from "react";
import type { ProductType } from "../types/ProductType"
import ProductComponent from "./ProductComponent"
interface CartComponentProps {
    product: ProductType[];
}
const CartComponent = ({ product }: CartComponentProps) => {
    const [count, setCount] = useState<number>(0)
    const [bill, setBill] = useState<number>(0)
    const [selectedItems, setSelectedItems] = useState<number[]>([])
    const handleAddToCart = (price: number, id:number) => {
        setCount((prev) => prev + 1)
        setBill((prev) => prev + price)
        setSelectedItems((prev) => [...prev, id])
    }
    return (
        <div className="p-2">
            <div>{selectedItems.join(",")}</div>
            <div className="flex items-center justify-between">
                <div className="flex">Cart: <span className=" flex items-center justify-center bg-amber-950 rounded-full p-2 size-7 text-white font-bold ">{count}</span></div>
                <div className="flex">Bill: <span className=" flex items-center justify-center bg-amber-950 rounded px-7 text-white font-bold ">{bill}</span></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-2 gap-2">
                {product.map((p) =>
                    <div key={p.id}><ProductComponent product={p} onAddToCartEvent={() => handleAddToCart(p.price,p.id)} /></div>
                )}
            </div>
        </div>
    )
}

export default CartComponent
