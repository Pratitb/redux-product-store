import { ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'

const Header = () => {
    const cartItemsLength = useSelector((state: RootState) => state.cart.shortlistedItems).length
    return (
        <div className='flex justify-between items-center relative'>
            <p className='capitalize text-xl text-gray-600 font-semibold'>redux product store</p>
            <div>
                <ShoppingCart size={28} />
                <span className='absolute -top-2 -right-2 bg-red-500 text-gray-200 text-sm rounded-full w-5 h-5 flex justify-center items-center'>{cartItemsLength}</span>
            </div>
        </div>
    )
}

export default Header