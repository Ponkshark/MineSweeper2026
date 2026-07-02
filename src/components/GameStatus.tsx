type GameStatusProps = {
    isGameWon:boolean
    isGameOver:boolean
    isGameEnded: boolean
    minesLeft: number
}

const GameStatus = (props: GameStatusProps) => {
    const {isGameWon, isGameOver, isGameEnded, minesLeft} = props;

    return (  
        <>
        {isGameWon && <span>You win!</span>}
        {isGameOver && <span>Game over!</span>}
        {!isGameEnded && (
            <>
            <span className="header-icon">💣</span>
            {minesLeft}
            </>
        )}
        </>
    );
}
 
export default GameStatus;