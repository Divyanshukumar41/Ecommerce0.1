import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header'

const CustomerLayout = () => {
    return (
        <>
            <Header />
            <Outlet/>
            {/* <Footer /> */}
        </>
    )
}

export default CustomerLayout