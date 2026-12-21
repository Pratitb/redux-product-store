import { useDispatch, useSelector } from "react-redux"
import CartItem from "../components/CartItem"
import type { RootState } from "../store/store"
import { removeItem } from "../store/cartSlice"
import { Link } from "react-router-dom"

const Cart = () => {
    const dispatch = useDispatch()
    const cartItems = useSelector((state: RootState) => state.cart.shortlistedItems)
    const cartLength = cartItems.length
    const cartCost = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)

    return (
        <div className="mt-4">
            <p className="capitalize font-semibold">total items: {cartLength}</p>
            <div className="my-4 flex flex-col gap-4">
                {cartLength ?
                    (cartItems.map(ci =>
                        <CartItem key={ci.id} id={ci.id} image={ci.image}
                            name={ci.name} cost={ci.price} quantity={ci.quantity}
                            getRemoveFn={() => dispatch(removeItem((ci.id)))}
                        />)
                    ) :
                    <div>
                        <p className="capitalize">no items are added to cart.</p>
                        <p className="capitalize">checkout products on <Link to={'/'} className="underline text-blue-400">home</Link></p>
                    </div>
                }
            </div>
            <p className="capitalize font-semibold">total cart cost: &#8377;{cartCost}</p>
        </div>
    )
}

export default Cart