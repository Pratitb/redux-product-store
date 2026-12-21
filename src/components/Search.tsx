import { SearchSparkles } from "lucide-react"

interface SearchProps {
    getActionFn: (search: React.ChangeEvent<HTMLInputElement>) => void
}
const Search = ({ getActionFn }: SearchProps) => {
    return (
        <div className="relative mt-2">
            <SearchSparkles size={18} className="absolute top-3 left-2 text-gray-500" />
            <input type="text" name="product-search" id="products" placeholder='search any product...' onChange={getActionFn} className="w-full focus-visible:outline-none common-border py-2 pl-8 pr-6 text-gray-500 bg-gray-100" />
        </div>
    )
}

export default Search