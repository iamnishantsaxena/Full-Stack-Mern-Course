import { useState, useEffect } from "react";

function Clock() {
  const [now, setNow] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(id);
  }, []);

  return <h2>{now}</h2>;
}

export default Clock;