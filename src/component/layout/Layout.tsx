import { type FC, type ReactNode } from 'react'
import style from'./Layout.module.scss'

interface LayoutProps {
    children: ReactNode
}

const Layout: FC<LayoutProps> = ({ children }) => {
    return (
        <div className={style.layout}>{children}</div>
    )
}

export default Layout