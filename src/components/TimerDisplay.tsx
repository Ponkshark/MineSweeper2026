const TimerDisplay = ({timeDiff}: {timeDiff: string}) => {
    return ( 
        <>
        <span className="header-icon">⏱️</span>
        {timeDiff}
        </>
     );
}
 
export default TimerDisplay;