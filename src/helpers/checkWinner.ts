export interface WinnerResult {
    winner: number | null;
    isDraw: boolean;
    winningCells?: { row: number; col: number }[];
}

export const checkWinner = (board: number[][], winLength: number): WinnerResult => {
    if (board.length === 0 || board[0].length === 0)
        return { winner: null, isDraw: false };

    const totalRows = board.length;
    const totalColumns = board[0].length;

    const hasWinningLine = (
        startRow: number,
        startColumn: number,
        rowDirection: number,
        columnDirection: number
    ): WinnerResult => {
        const firstCellValue = board[startRow][startColumn];
        if (firstCellValue === 0) return { winner: null, isDraw: false };

        const cells = [{ row: startRow, col: startColumn }];

        for (let step = 1; step < winLength; step++) {
            const currentRow = startRow + rowDirection * step;
            const currentColumn = startColumn + columnDirection * step;

            if (
                currentRow < 0 || currentRow >= totalRows ||
                currentColumn < 0 || currentColumn >= totalColumns ||
                board[currentRow][currentColumn] !== firstCellValue
            ) {
                return { winner: null, isDraw: false };
            }

            cells.push({ row: currentRow, col: currentColumn });
        }

        return { winner: firstCellValue, isDraw: false, winningCells: cells };
    };

    for (let rowIndex = 0; rowIndex < totalRows; rowIndex++) {
        for (let columnIndex = 0; columnIndex < totalColumns; columnIndex++) {
            const directions = [
                [0, 1], [1, 0], [1, 1], [1, -1],
            ] as const;

            for (const [rowDirection, columnDirection] of directions) {
                const result = hasWinningLine(rowIndex, columnIndex, rowDirection, columnDirection);
                if (result.winner !== null) return result;
            }
        }
    }

    const isBoardFull = board.every(row => row.every(cell => cell !== 0));
    return { winner: null, isDraw: isBoardFull };
};
