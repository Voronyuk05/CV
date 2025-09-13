'use client'
import { Header } from './Header/Header'
import styles from './DashboardLayout.module.scss'

export const DashboardLayout = ({children}: React.PropsWithChildren) => {
    return (
        <div className='w-full h-full flex flex-col'>
            <Header />
            <main>
                {children}
            </main>
        </div>
    )
}