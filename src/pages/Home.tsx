import { useState } from 'react'
import Dropdown from '../components/Dropdown'
import Search from '../components/Search'
import { categories, products, sorting } from '../utils/data'
import Product from '../components/Product'

const Home = () => {
    const [category, setCategory] = useState('all')
    const [sort, setSort] = useState(sorting[0].label)
    const [optionsVisible, setOptionsVisible] = useState(false)
    const [sortingVisible, setSortingVisible] = useState(false)
    console.log(optionsVisible, sortingVisible)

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

    return (
        <div>
            <Search />
            <div className='flex gap-4 mt-3'>
                <Dropdown opts={categories} selectedcategory={category} getSelectedClick={handleOptionsVisible} getOptionsVisible={optionsVisible} getOptionClick={handleOptionClick} />
                <Dropdown opts={sorting} selectedcategory={sort} getSelectedClick={handleSortingVisible} getOptionsVisible={sortingVisible} getOptionClick={handleSortClick} />
            </div>
            <div className='flex flex-wrap gap-4 mt-6 max-h-[calc(100vh-70px-150px)] overflow-y-auto'>
                {products.map(p => <Product name={p.name} price={p.price} rating={p.rating} reviews={p.reviews} image={p.image} />)}
            </div>
        </div>
    )
}

export default Home