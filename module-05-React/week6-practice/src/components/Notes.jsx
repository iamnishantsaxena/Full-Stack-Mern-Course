import { useState, useEffect } from "react";

function Notes() {
    const [note, setNote] = useState(localStorage.getItem("note") || "");

    useEffect(() => {
        localStorage.setItem("note", note);
    });

    return <textarea value={note} onChange={(e) => setNote(e.target.value)} />
}

export default Notes;