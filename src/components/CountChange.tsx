import { Minus, Plus } from 'lucide-react'
interface CountProps {
    getQuantity: number
    getDecrement?: () => void
    getIncrement?: () => void
}

const CountChange = ({ getQuantity = 0, getDecrement, getIncrement }: CountProps) => {
    return (
        <div className="flex items-center justify-center gap-4">
            <button onClick={getDecrement}>
                <Minus size={24} className="bg-gray-200 rounded-full p-1 cursor-pointer" />
            </button>
            <span className="text-lg">{getQuantity}</span>
            <button onClick={getIncrement}>
                <Plus size={24} className="bg-gray-200 rounded-full p-1 cursor-pointer" />
            </button>
        </div>
    )
}

export default CountChange