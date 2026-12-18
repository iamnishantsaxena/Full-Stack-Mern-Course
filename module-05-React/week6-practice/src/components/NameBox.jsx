import { useState } from "react";


export function NameBox() {
    const [name, setName] = useState("");

    return (
        <div className='card'>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>Hello, {name || "stranger"}</p>
        </div>
    );
}