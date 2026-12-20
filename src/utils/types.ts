import type { LucideIcon } from "lucide-react"

export interface DropdownOpt {
    label: string
    value: string
}

export interface ProductKeys {
    id: number,
    name: string,
    category: string,
    price: number
    rating: number,
    reviews: number
    image: string
    quantity: number
}

export interface MenuLink {
    name: string
    route: string
    icon: LucideIcon
}