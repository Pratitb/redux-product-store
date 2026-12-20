import { Home, ShoppingCart, User } from "lucide-react";
import type { DropdownOpt, MenuLink, ProductKeys } from "./types";

export const categories: DropdownOpt[] = [
    {
        label: 'all',
        value: 'all'
    },
    {
        label: 'electronics',
        value: 'electronics'
    },
    {
        label: 'fashion',
        value: 'fashion'
    },
    {
        label: 'home',
        value: 'home'
    },
    {
        label: 'sports',
        value: 'sports'
    },
    {
        label: 'books',
        value: 'books'
    },
]
export const sorting = [
    { label: 'cost: low first', value: 'low' },
    { label: 'cost: high first', value: 'high' },
]

export const products: ProductKeys[] = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", quantity: 0, price: 2499, rating: 4.5, reviews: 128, image: "https://picsum.photos/400/400?random=1" },
    { id: 2, name: "Smart Watch", category: "Electronics", quantity: 0, price: 3999, rating: 4.2, reviews: 86, image: "https://picsum.photos/400/400?random=2" },
    { id: 3, name: "Running Shoes", category: "Fashion", quantity: 0, price: 1999, rating: 4.7, reviews: 245, image: "https://picsum.photos/400/400?random=3" },
    { id: 4, name: "Backpack", category: "Fashion", quantity: 0, price: 1499, rating: 4.3, reviews: 73, image: "https://picsum.photos/400/400?random=4" },
    { id: 5, name: "Coffee Maker", category: "Home", quantity: 0, price: 2999, rating: 4.6, reviews: 192, image: "https://picsum.photos/400/400?random=5" },
    { id: 6, name: "Desk Lamp", category: "Home", quantity: 0, price: 999, rating: 4.1, reviews: 54, image: "https://picsum.photos/400/400?random=6" },
    { id: 7, name: "Bluetooth Speaker", category: "Electronics", quantity: 0, price: 1799, rating: 4.4, reviews: 167, image: "https://picsum.photos/400/400?random=7" },
    { id: 8, name: "Casual T-Shirt", category: "Fashion", quantity: 0, price: 799, rating: 4.0, reviews: 91, image: "https://picsum.photos/400/400?random=8" },
    { id: 9, name: "Water Bottle", category: "Home", quantity: 0, price: 499, rating: 4.3, reviews: 112, image: "https://picsum.photos/400/400?random=9" }
]

export const menuLinks: MenuLink[] = [
    {
        name: 'home',
        route: '/',
        icon: Home
    },
    {
        name: 'cart',
        route: '/cart',
        icon: ShoppingCart
    },
    {
        name: 'profile',
        route: '/profile',
        icon: User
    }
]