import type { LucideIcon } from "lucide-react"

export interface DropdownOpt {
    label: string
    value: string
}

export interface Product {
    id: number,
    name: string,
    category: string,
    price: number
    rating: number,
    reviews: number
    image: string
}

export interface MenuLink {
    name: string
    route: string
    icon: LucideIcon
}