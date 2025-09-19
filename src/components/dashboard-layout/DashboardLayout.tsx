'use client'
import { Toaster } from 'react-hot-toast'
import { Header } from './Header/Header'


export const DashboardLayout = ({children}: React.PropsWithChildren) => {
    return (
        <div className='w-full h-full flex flex-col m-0 p-0'>
            <Header />
            <Toaster position="top-center" reverseOrder={false}/>
            <main className='h-1052 w-full flex bg-primary mt-32'>
                {children}
            </main>
            
        </div>
    )
}