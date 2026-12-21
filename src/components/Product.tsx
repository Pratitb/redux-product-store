import { ShoppingCart, Star } from "lucide-react"
import Button from "./Button"
import { useDispatch, useSelector } from "react-redux"
import { addItem, decrementItem, incrementItem } from "../store/cartSlice"
import CountChange from "./CountChange"
import type { ProductKeys } from "../utils/types"
import type { RootState } from "../store/store"

interface ProductProps {
    product: ProductKeys
}
const Product = ({ product }: ProductProps) => {
    const dispatch = useDispatch()
    const cartItems = useSelector((state: RootState) => state.cart.shortlistedItems)
    const cartItem = cartItems.find(i => i.id === product.id)

    return (
        <div className="flex flex-col max-w-[47%] sm:max-w-[31%] lg:max-w-[23%] common-border px-2 py-2 pb-2 bg-gray-50">
            <img src={product.image} alt="" className="rounded-lg" />
            <div className="my-4 min-h-25 flex-1">
                <p className="font-semibold text-gray-400">{product.name}</p>
                <p className="font-semibold">&#8377;{product.price}</p>
                <div className="flex items-center leading-3 gap-1 mt-3 text-gray-400">
                    <Star size={16} fill="#ffd54f" className="text-amber-300" />
                    <span>{product.rating}</span>
                    <span>({product.reviews})</span>
                </div>
            </div>
            {cartItem ?
                <CountChange
                    getQuantity={cartItem.quantity}
                    getDecrement={() => dispatch(decrementItem(cartItem.id))}
                    // getDecrement={() => console.log('decrement')}
                    getIncrement={() => dispatch(incrementItem(cartItem.id))}
                // getIncrement={() => console.log('increment')}
                /> :
                <Button label="add to cart" getClass="primary"
                    trailIcon={<ShoppingCart size={16} />}
                    getActionFn={() => dispatch(addItem(product))} />
            }
        </div>
    )
}

export default Product