import { Trash } from "lucide-react"
import CountChange from "./CountChange"

interface ItemProps {
    image: string
    name: string
    cost: number
    quantity: number
    getRemoveFn: () => void
}

const CartItem = (props: ItemProps) => {
    return (
        <div className="flex bg-gray-100 rounded-lg pl-4 pr-6 pt-4 pb-6 gap-6">
            <img className="max-w-20 rounded-lg" src={props.image} alt="" />

            <div className="flex flex-col w-full">
                {/* name and cost */}
                <div>
                    <p className="font-semibold capitalize">{props.name}</p>
                    <p className="font-semibold">&#8377;{props.cost}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                    {/* quantity */}
                    <CountChange getQuantity={props.quantity} />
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