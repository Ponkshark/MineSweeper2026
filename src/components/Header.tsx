import GameStatus from "./GameStatus"
import TimerDisplay from "./TimerDisplay"

type HeaderProps = {
    isGameWon:boolean
    isGameOver:boolean
    isGameEnded: boolean
    minesLeft: number
    timeDiff: string
    startNewGame: () => void
    restartGame: () => void
}

const Header = (props: HeaderProps) => {
    const {isGameWon, isGameOver, isGameEnded, minesLeft, timeDiff, startNewGame, restartGame} = props;

    return (
        <header>
            <div className="header-label">
                <GameStatus 
                isGameWon={isGameWon}
                isGameOver={isGameOver}
                isGameEnded={isGameEnded}
                minesLeft={minesLeft}
                />
            </div>
            <div className="header-buttons">
                <button onClick={startNewGame}>New Game</button>
                <button onClick={restartGame}>Restart</button>
            </div>
            <div className="header-label">
                <TimerDisplay timeDiff={timeDiff} />
            </div>
        </header>
    );
};

export default Header;