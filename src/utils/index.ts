import { DIRECTIONS } from "../constants";
import type { GameCell, TBoard } from "../types";

const createBoard = (rows: number, cols: number) => {
    const board: TBoard = [];

    for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
        board[rowIndex] = [];

        for (let cellIndex = 0; cellIndex < cols; cellIndex++) {
            board[rowIndex][cellIndex] = {
                value: null,
                isOpened: false,
                isFlagged: false
            }
        }
    }

    return board;
}

const fillBoardWithMines = (emptyBoard: TBoard, rows: number, cols: number, totalMines: number) => {
    let mines = 0;

    while (mines < totalMines) {
        const row = Math.floor(Math.random() * rows);
        const column = Math.floor(Math.random() * cols);

        if (emptyBoard[row][column].value !== "M") {
        (emptyBoard[row][column] as GameCell).value = "M";
        mines++;
        }
    }

    return emptyBoard;
}

const fillBoardWithNumbers = (board: TBoard) => {
board.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
        if (cell.value !== "M") {
            let minesAround = 0;

            DIRECTIONS.forEach(([dRow, dCol]) => {
                const newRow = rowIndex + dRow;
                const newCol = colIndex + dCol;

                if (newRow in board && newCol in board[newRow]){
                if (board[newRow][newCol].value === "M") {
                    minesAround++
                }
                }
            });

            cell.value = minesAround;
        }
    })
})

return board;
}

export const initBoard = (rows: number, cols: number, totalMines: number) => {
    const emptyBoard =createBoard(rows, cols);
    const boardWithMines = fillBoardWithMines(emptyBoard, rows, cols, totalMines);
    const gameBoard = fillBoardWithNumbers(boardWithMines);

    return gameBoard;
}

export const initGame = (rows: number, cols: number, totalMines: number) => {
    return initBoard(rows, cols, totalMines);
}

export const revealEmptyCells = (board: TBoard, rows: number, cols: number, row: number, col: number) => {
    const queue: [number, number][] = [[row, col]];

    while(queue.length > 0) {
        const [currentRow, currentCol] = queue.shift()!;

        const cell = board[currentRow][currentCol];
        cell.isOpened = true;

        if (cell.value === 0) {
            for (const [dRow, dCol] of DIRECTIONS) {
                const newRow = currentRow + dRow;
                const newCol = currentCol + dCol;

                if (newRow >= 0 && newRow < rows && newCol >=0 && newCol < cols && !board[newRow][newCol].isOpened && !board[newRow][newCol].isFlagged) {
                    queue.push([newRow, newCol]);
                }
            };
        }
    }

    return board;
}

export const revealAllMines = (board: TBoard, highlightWin?: boolean) => {
    board.forEach((row) => {
        row.forEach((cell) => {
            if (cell.value === "M") {
                cell.isOpened = true;

                if (highlightWin) {
                    cell.highlight = 'green';
                }
            }
        })
    })
}

export const checkGameWon = (board: TBoard, totalMines: number) => {
    let unopenedCells = 0;
    let correctlyFlaggedMines = 0;

    board.forEach((row) => (
        row.forEach((cell) => {
            if (!cell.isOpened) {
                unopenedCells++
            }

            if (cell.isFlagged && cell.value === "M") {
                correctlyFlaggedMines++
            }
        })
    ))

    return unopenedCells === totalMines || correctlyFlaggedMines === totalMines;
}

export const getTimeDiff = (timeNow: Date | null, timeStarted: Date | null) => {
    if (timeNow === null || timeStarted === null) {
        return "00:00";
    }

    return new Intl.DateTimeFormat('en-GB', {
        minute: '2-digit',
        second: '2-digit',
    }).format(timeNow.getTime() - timeStarted.getTime());
}