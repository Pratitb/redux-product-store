import { useDispatch, useSelector } from "react-redux"
import CartItem from "../components/CartItem"
import type { RootState } from "../store/store"
import { removeItem } from "../store/cartSlice"

const Cart = () => {
    const dispatch = useDispatch()
    const cartItems = useSelector((state: RootState) => state.cart.shortlistedItems)

    return (
        <div className="mt-4 flex flex-col gap-4">
            {cartItems.map(ci => {
                const itemCost = ci.price * ci.quantity
                return (
                    <CartItem key={ci.name} id={ci.id} image={ci.image} name={ci.name} cost={itemCost} quantity={ci.quantity} getRemoveFn={() => dispatch(removeItem((ci.id)))} />
                )
            })}
        </div>
    )
}

export default Cart