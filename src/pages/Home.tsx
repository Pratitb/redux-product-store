import { useState } from 'react'
import Dropdown from '../components/Dropdown'
import Search from '../components/Search'
import { categories, products, sorting } from '../utils/data'
import Product from '../components/Product'

const Home = () => {
    // STATES ******************
    const [category, setCategory] = useState('all')
    const [optionsVisible, setOptionsVisible] = useState(false)

    const [sort, setSort] = useState(sorting[0].value)
    const [sortingVisible, setSortingVisible] = useState(false)

    const [searchQuery, setSearchQuery] = useState('')

    // FUNCTIONS ******************
    const handleOptionsVisible = () => {
        setOptionsVisible(!optionsVisible)
    }
    const handleOptionClick = (o: string) => {
        setCategory(o)
        setOptionsVisible(false)
    }

    const handleSortingVisible = () => {
        setSortingVisible(!sortingVisible)
    }

    const handleSortClick = (o: string) => {
        setSort(o)
        setSortingVisible(false)
    }

    const handleSearchQeury = (search: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(search.target.value)
    }

    // FILTERS ******************
    const searchFn = () => {
        let result = [...products]

        // search
        if (searchQuery) {
            const trimSearch = searchQuery.toLowerCase().trim()
            result = result.filter(p => p.name.toLowerCase().includes(trimSearch))
        }

        // category
        if (category !== 'all')
            result = result.filter(r => r.category.toLowerCase() === category.toLowerCase())

        // sorting
        if (sort.includes('low')) {
            result.sort((a, b) => a.price - b.price)
        }
        else {
            result.sort((a, b) => b.price - a.price)
        }

        return result
    }

    return (
        <div>
            <Search getActionFn={handleSearchQeury} />
            <div className='flex gap-4 mt-3'>
                <Dropdown opts={categories} selectedcategory={category} getSelectedClick={handleOptionsVisible} getOptionsVisible={optionsVisible} getOptionClick={handleOptionClick} />
                <Dropdown opts={sorting} selectedcategory={sort} getSelectedClick={handleSortingVisible} getOptionsVisible={sortingVisible} getOptionClick={handleSortClick} />
            </div>
            <div className='flex flex-wrap gap-4 mt-6 max-h-[calc(100vh-70px-150px)] overflow-y-auto'>
                {searchFn().map(p => <Product key={`${p.id}-${p.name}`} product={p} />)}
            </div>
        </div>
    )
}

export default Home