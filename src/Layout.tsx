import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import MobileMenu from './components/MobileMenu'

const Layout = () => {
    return (
        <main className=''>
            <div className='container'>
                <Header />
                <Outlet />
                <MobileMenu />
            </div>
        </main>
    )
}

export default Layout