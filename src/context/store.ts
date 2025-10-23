import { createContext, useContext } from "react";

interface StoreContext {
    boardStyle: string,
    cells: number[][],
    disableBoard: boolean,
    size: number,
    turn: number,
    changeSize: (size: 3 | 4 | 5 | 6) => void,
    handleClick: (rowIndex: number, colIndex: number) => void,
    reset: () => void,
    changeWinLength: (num: number) => void,
}

export const GameStoreContext = createContext<StoreContext | null>(null);

export const useGameStoreContext = () => {
    const context = useContext(GameStoreContext);
    if (!context) {
        if (!context) throw new Error("useGameStoreContext must be used within ContextProvider");
    }
    return context;
}