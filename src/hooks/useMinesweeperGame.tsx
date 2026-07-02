import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { checkGameWon, initBoard, initGame, revealAllMines, revealEmptyCells } from "../utils";
import type { TBoard, TLevel } from "../types";
import { DEFAULT_LEVEL, LEVELS } from "../constants";
import useTimer from "./useTimer";
import useSFX from "./useSFX";

const useMinesweeperGame = () => {
    const [level, setLevel] = useState(DEFAULT_LEVEL);
    const currentLevel = LEVELS[level];

    const changeLevel = useCallback((selectedLevel: TLevel) => {
        setLevel(selectedLevel);
    }, []);

    const [gameBoard, setGameBoard] = useState(initGame(LEVELS[DEFAULT_LEVEL].rows, LEVELS[DEFAULT_LEVEL].cols, LEVELS[DEFAULT_LEVEL].totalMines));
    
    // Reset the game board and related states

    const resetBoard = useCallback((isRestart?: boolean) => {
        stopTimer();
        resetTimer();
        setTotalFlags(0);
        setIsGameOver(false);
        setIsGameWon(false);

        if (isRestart) {
            setGameBoard((prevGameBoard) => 
                prevGameBoard.map((row) => 
                    row.map((cell) => ({
                        value: cell.value,
                        isFlagged: false,
                        isOpened: false,
                    }))
                )
        );
        } else {
            setGameBoard(
                initGame(
                    currentLevel.rows, 
                    currentLevel.cols, 
                    currentLevel.totalMines
                )
            );
        }
    }, [currentLevel]);

    const startNewGame = useCallback(() => {
        resetBoard();
    }, [resetBoard]);

    const restartGame = useCallback(() => {
        resetBoard(true);
    }, [resetBoard]);

    useEffect(() => {
        startNewGame();
    }, [level]);

    const {playSoundEffect} = useSFX();

    const [isGameOver, setIsGameOver] = useState(false);
    const [isGameWon, setIsGameWon] = useState(false);
    const isGameEnded = isGameOver || isGameWon;

    const [totalFlags, setTotalFlags] = useState(0);
    const minesLeft = currentLevel.totalMines - totalFlags;

    const { timeDiff, isTimerRunning, startTimer, stopTimer, resetTimer } = 
    useTimer();

    useEffect(() => {
    if (isGameEnded) {
        stopTimer();
    }
    }, [isGameEnded, stopTimer]);

    const openCell = (board: TBoard, row: number, col: number) => {
        if (!isTimerRunning) startTimer();
        const newGameBoard: TBoard = JSON.parse(JSON.stringify(board));
        const cell = newGameBoard[row][col];
        const isMineCell = cell.value === "M";
        const isNumberCell = typeof cell.value === "number" && cell.value > 0;
        const isEmptyCell = typeof cell.value === "number" && cell.value === 0;

        // If the cell is a mine, set the game over state and reveal all mines

        if (isMineCell) {
            setIsGameOver(true);
            cell.highlight = 'red';
            revealAllMines(newGameBoard);
            playSoundEffect('GAME_OVER');
        }

        // If the cell is not a mine, open it and check for game win condition

        if (!isMineCell) {
            cell.isOpened = true;
            if (isNumberCell) {
                playSoundEffect('REVEAL_NUMBER');
            }

            if (isEmptyCell) {
                revealEmptyCells(newGameBoard, currentLevel.rows, currentLevel.cols, row, col);
                playSoundEffect('REVEAL_EMPTY');
            }

            if (checkGameWon(newGameBoard, currentLevel.totalMines)) {
                setIsGameWon(true);
                revealAllMines(newGameBoard, true);
                playSoundEffect("GAME_WIN");
            }
        }

        return newGameBoard;
    }

    const handleCellLeftClick = (row: number, col:number) => {
        if (isGameEnded || gameBoard[row][col].isOpened || gameBoard[row][col].isFlagged) {
            return null;
        }

        const mineCell = gameBoard[row][col].value === "M";
        const isFirstClick = !isTimerRunning;
        const isFirstClickOnMine = mineCell && isFirstClick;

        let newGameBoard: TBoard;

        // If the first click is on a mine, reinitialize the board until the clicked cell is not a mine

        if (isFirstClickOnMine) {
            do {
                newGameBoard = initBoard(currentLevel.rows, currentLevel.cols, currentLevel.totalMines);
            } while (newGameBoard[row][col].value === "M");
        } else {
            newGameBoard = JSON.parse(JSON.stringify(gameBoard));
        }

        const boardAfterOpeningCell = openCell(newGameBoard, row, col);

        // Update the game board state after opening the cell

        if (boardAfterOpeningCell) {
        setGameBoard(boardAfterOpeningCell);
        }
    }

    const handleCellRightClick = (e: MouseEvent<HTMLDivElement>, row: number, col: number) => {
        e.preventDefault();

        if (isGameEnded || gameBoard[row][col].isOpened) {
            return;
        }

        if (!isTimerRunning) startTimer();

        let flagsDiff = 0;

        // Update the game board state when a cell is flagged or unflagged

        setGameBoard((prevGameBoard) => {
            const newGameBoard: TBoard = JSON.parse(JSON.stringify(gameBoard));
            const cell = prevGameBoard[row][col];

            if (cell.isFlagged) {
                newGameBoard[row][col].isFlagged = false;
                if (!flagsDiff) {
                    flagsDiff --;
                }
                playSoundEffect("FLAG_REMOVE");
            }

            if (!cell.isFlagged) {
                newGameBoard[row][col].isFlagged = true;
                if (!flagsDiff) {
                    flagsDiff ++;
                }
                playSoundEffect("FLAG_PLACE");
            }

            // Check if the game is won after flagging/unflagging a cell

            if (checkGameWon(newGameBoard, currentLevel.totalMines)) {
                revealAllMines(newGameBoard, true);
                setIsGameWon(true);
                playSoundEffect("GAME_WIN");
            }

            return newGameBoard;
        })

        setTotalFlags((prevTotalFlags) => prevTotalFlags + flagsDiff);
    }

    return {
        level, 
        changeLevel,
        gameBoard, 
        handleCellLeftClick, 
        handleCellRightClick,
        isGameWon,
        isGameOver,
        isGameEnded,
        minesLeft,
        timeDiff,
        startNewGame,
        restartGame,
    };
}

export default useMinesweeperGame;