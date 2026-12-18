import { Outlet } from 'react-router-dom'
import Header from './components/Header'

const Layout = () => {
    return (
        <main className='min-h-screen'>
            <div className='container'>
                <Header />
                <Outlet />
            </div>
        </main>
    )
}

export default Layout