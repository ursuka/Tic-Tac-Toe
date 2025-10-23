import type { FC, ReactNode } from "react"
import { GameStoreContext } from "./store"
import { useGameEvents } from "../hooks/useGameEvents"
import style from '../component/board/Board.module.scss'

interface ContextproviderProps {
    children: ReactNode
}

export const ContextProvider: FC<ContextproviderProps> = ({ children }) => {
    const events = useGameEvents({ style })

    return <GameStoreContext.Provider value={events}>
        {children}
    </GameStoreContext.Provider>
}