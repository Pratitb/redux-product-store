import { ShoppingCart } from 'lucide-react'

const Header = () => {
    return (
        <div className='flex justify-between items-center'>
            <p className='capitalize text-xl text-gray-600 font-semibold'>redux product store</p>
            <ShoppingCart />
        </div>
    )
}

export default Header