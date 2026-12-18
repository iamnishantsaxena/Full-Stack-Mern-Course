import { useState, useEffect } from "react";

function StopWatch() {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => setSeconds((s) => s + 1), 1000);
        return () => clearInterval(id);
    }, [running]);

    return (
        <div className='card'>
            <p>Seconds: {seconds}</p>
            <button onClick={() => setRunning(true)}>Start</button>
            <button onClick={() => setRunning(false)}>Stop</button>
            <button onClick={() => setSeconds(0)}>Reset</button>
        </div>
    );
}

export default StopWatch;