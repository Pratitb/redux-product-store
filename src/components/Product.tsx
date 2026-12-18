import { ShoppingCart, Star } from "lucide-react"
import Button from "./Button"

interface ProductProps {
    name: string
    price: number
    rating: number
    reviews: number
    image: string
}
const Product = (props: ProductProps) => {
    return (
        <div className="flex flex-col max-w-[47%] common-border px-2 py-2 pb-4 bg-gray-50">
            <img src={props.image} alt="" className="rounded-lg" />
            <div className="mt-3 min-h-25 flex-1">
                <p className="font-semibold text-gray-400">{props.name}</p>
                <p className="font-semibold">&#8377;{props.price}</p>
                <div className="flex items-center leading-3 gap-1 mt-3 text-gray-400">
                    <Star size={16} fill="#ffd54f" className="text-amber-300" />
                    <span>{props.rating}</span>
                    <span>({props.reviews})</span>
                </div>
            </div>
            <Button label="add to cart" getClass="primary" trailIcon={<ShoppingCart size={14} />} />
        </div>
    )
}

export default Product