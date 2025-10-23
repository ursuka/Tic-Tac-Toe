import { useState, useRef, useEffect, useMemo } from "react";
import { checkWinner } from "../helpers/checkWinner";


interface UseGameEventsProps {
    style: Record<string, string>;
}

interface UseGameEventsRetrun {
    boardStyle: string,
    cells: number[][],
    disableBoard: boolean,
    size: number,
    turn: number,
    changeSize: (size: 3 | 4 | 5 | 6) => void,
    handleClick: (rowIndex: number, colIndex: number) => void,
    reset: () => void,
    changeWinLength: (length: number) => void,
}

export const useGameEvents = ({ style }: UseGameEventsProps): UseGameEventsRetrun => {
    const [size, setSize] = useState<3 | 4 | 5 | 6>(5);
    const [winlength, setWinLength] = useState<number>(3);
    const [cells, setCells] = useState<number[][]>(Array.from({ length: size }, () => Array(size).fill(0)));
    const [disableBoard, setDisableBoard] = useState<boolean>(false);
    const [winningCells, setWinningCells] = useState<{ row: number; col: number }[] | null>(null);
    const turnRef = useRef<number>(1);

    useEffect(() => {
        setCells(Array.from({ length: size }, () => Array(size).fill(0)));
    }, [size])

    const handleClick = (rowIndex: number, colIndex: number) => {
        setCells(prevCells => {
            const newCells = structuredClone(prevCells);

            if (newCells[rowIndex][colIndex] !== 0) return newCells;
            if (turnRef.current % 2 === 0) {
                newCells[rowIndex][colIndex] = -1
            } else {
                newCells[rowIndex][colIndex] = 1
            }
            turnRef.current++;
            return newCells;
        })
    }

    const boardStyle = useMemo(() => {
        const map = {
            3: style.board3x3,
            4: style.board4x4,
            5: style.board5x5,
            6: style.board6x6,
            7: style.board7x7,
        }
        return map[size];
    }, [size, style])


    const changeSize = (newSize: 3 | 4 | 5 | 6) => {
        setSize(newSize);
    }

    useEffect(() => {
        const winner = checkWinner(cells, winlength);
        if (winner === null) return;
        setTimeout(() => {
            if (winner.winner) {
                alert(winner.winner === -1 ? '⭕ Player 1 wins!' : '❌ Player 2 wins!');
                setDisableBoard(true);
            } else if (winner.isDraw) {
                alert("It's a draw!");
                setDisableBoard(true);
            }
        }, 100);
    }, [cells, winlength]);

    const reset = () => {
        setCells(Array.from({ length: size }, () => Array(size).fill(0)));
        turnRef.current = 1;
        setDisableBoard(false);
    }

    const changeWinLength = (length: number) => {
        setWinLength(length);
    }

    return {
        boardStyle,
        cells,
        disableBoard,
        size,
        turn: turnRef.current,
        changeSize,
        handleClick,
        reset,
        changeWinLength
    }
}

