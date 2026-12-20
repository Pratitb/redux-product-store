import type React from "react"

interface ButtonProps {
    trailIcon?: React.ReactNode
    label?: string
    leadIcon?: React.ReactNode
    getClass: keyof typeof buttonClass
    getActionFn: () => void
}

type VariantKeys = 'primary' | 'secondary'

const buttonClass: Record<VariantKeys, string> = {
    primary: 'bg-black text-gray-300 px-3 py-2',
    secondary: 'bg-gray-100 text-black',
}

const Button = ({ trailIcon, label, leadIcon, getClass, getActionFn }: ButtonProps) => {
    return (
        <div className={`flex items-center mt-4 gap-2 rounded-lg cursor-pointer ${buttonClass[getClass]}`} onClick={getActionFn}>
            {trailIcon && <span>{trailIcon}</span>}
            {label && <p className={`text-xs capitalize`}>{label}</p>}
            {leadIcon && <span>{leadIcon}</span>}
        </div>
    )
}

export default Button