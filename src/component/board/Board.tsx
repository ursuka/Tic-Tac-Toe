import { type FC } from 'react'
import style from './Board.module.scss'
import Cell from './cell/Cell'
import { useGameStoreContext } from '../../context/store';


const Board: FC = () => {
    const { boardStyle, cells, handleClick, disableBoard } = useGameStoreContext();

    return (
        <div className={`${style.board} ${boardStyle} ${disableBoard && style.boardDisabaled}`}>{cells.map((row, rowIndex) => {
            return row.map((cell, colIndex) => {
                return <Cell key={`${rowIndex}-${colIndex}`} onClick={() => handleClick(rowIndex, colIndex)} cell={cell} />
            })
        })}</div>
    )
}

export default Board