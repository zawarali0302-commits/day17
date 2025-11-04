import type { ProductType } from "../types/ProductType"

interface ProductComponentProps {
    product: ProductType;
    onAddToCartEvent: () => void;
}
const ProductComponent = ({ product, onAddToCartEvent: onAddToCartEvent }: ProductComponentProps) => {
    const { pic, description, price, isNew } = product
    return (
        <div className="flex flex-col p-2 justify-between rounded shadow gap-4 relative">
            <img src={pic} alt="" />
            <div>{description}</div>
            <div>Rs {price}</div>
            <button onClick={onAddToCartEvent} className="flex justify-center bg-amber-950 rounded-2xl text-white font-bold" >ADD TO CART</button>
            <div className="absolute right-1 ">{isNew && <h1 className="text-white font-bold bg-blue-500 rounded px-1">New</h1>}</div>
        </div>

    )
}

export default ProductComponent
