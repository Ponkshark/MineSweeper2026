import clsx from "clsx";
import { CELL_NUMBERS_COLORS } from "../constants";
import type { GameCell, TLevel } from "../types";

type CellProps = {
    cell: GameCell;
    rowIndex: number;
    cellIndex: number;
    handleCellLeftClick: (row: number, col:number) => void;
    handleCellRightClick: (e: React.MouseEvent<HTMLDivElement>, row: number, col: number) => void;
    level: TLevel;
}

const Cell = ({ cell, rowIndex, cellIndex, handleCellLeftClick, handleCellRightClick, level }: CellProps) => {
    return ( 
    <div 
        className={clsx(
        "cell", 
        typeof cell.value === 'number' && CELL_NUMBERS_COLORS[cell.value],
        cell.value === "M" && cell.highlight,
        level !== 'easy' && 'small'
    )}
    onClick={() => handleCellLeftClick(rowIndex, cellIndex)}
    onContextMenu={(e) => handleCellRightClick(e, rowIndex, cellIndex)}
    >
        {typeof cell.value === "number" && <>{cell.value || ""}</>}
        {cell.value === "M" && <>💣</>}
        {!cell.isOpened && <div className="overlay">
            <div className={clsx("flag", cell.isFlagged && "visible")}>🚩</div>
            </div>}
    </div> );
}
 
export default Cell;