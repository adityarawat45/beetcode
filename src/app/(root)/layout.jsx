import React from 'react'
import Navbar from '../../../modules/home/components/navbar'
import { currentUserRole } from '../../../modules/auth/actions'

const RootLayout = ({ children }) => {
    return (
        <main className='flex flex-col min-h-screen max-h-screen'>
            {/* <nav></nav> */}
            <Navbar userRole={currentUserRole}></Navbar>
            <div className='flex-1 flex flex-col px-4 pb-4'>
                <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-gray-900 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:16px_16px]">
                    {children}
                </div>
            </div>
        </main>
    )
}

export default RootLayout