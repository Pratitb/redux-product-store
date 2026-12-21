import { Trash } from "lucide-react"
import CountChange from "./CountChange"
import { useDispatch } from "react-redux"
import { decrementItem, incrementItem } from "../store/cartSlice"

interface ItemProps {
    id: number
    image: string
    name: string
    cost: number
    quantity: number
    getRemoveFn: () => void
}

const CartItem = (props: ItemProps) => {
    const dispatch = useDispatch()

    return (
        <div className="flex bg-gray-100 rounded-lg pl-4 pr-6 pt-4 pb-6 gap-6">
            <img className="max-w-20 rounded-lg" src={props.image} alt="" />

            <div className="flex flex-col w-full">
                {/* name and cost */}
                <div>
                    <p className="font-semibold capitalize">{props.name}</p>
                    <div className="flex gap-1 tracking-wide">
                        <span>&#8377;{props.cost}</span>
                        <span>x</span>
                        <span>{props.quantity}</span>
                        <span>=</span>
                        <span className="font-semibold">&#8377;{props.cost * props.quantity}</span>
                    </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                    {/* quantity */}
                    <CountChange
                        getQuantity={props.quantity}
                        getDecrement={() => dispatch(decrementItem(props.id))}
                        getIncrement={() => dispatch(incrementItem(props.id))}
                    />
                    {/* delete */}
                    <div>
                        <button onClick={props.getRemoveFn}>
                            <Trash size={20} className="text-gray-500 cursor-pointer" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default CartItem