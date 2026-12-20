import { useNavigate } from 'react-router-dom'
import { menuLinks } from '../utils/data'

const MobileMenu = () => {
    const navigate = useNavigate()
    const handleRouting = (route: string) => {
        navigate(route)
    }
    return (
        <div className='fixed bottom-0 left-0 w-full flex justify-center items-center gap-12 px-5 bg-white shadow-2xl border-t border-t-gray-300 py-2 rounded-tl-xl rounded-tr-xl'>
            {menuLinks.map(ml => {
                const Icon = ml.icon
                return (
                    <div key={ml.name} className='flex flex-col items-center cursor-pointer' onClick={() => handleRouting(ml.route)}>
                        <Icon size={16} />
                        <p className='text-sm capitalize'>{ml.name}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default MobileMenu