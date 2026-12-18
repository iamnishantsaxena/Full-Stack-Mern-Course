import { useState, useEffect } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //the effect and the drawing go here 

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(API_URL);
                if (!res.ok) throw new Error("HTTP: " + res.status);
                setUsers(await res.json());
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading) return <p>Loading....</p>;
    if (error) return <p className='error'>Something went wrong!: {error}</p>

    return (
        <ul>
            {users.map((u) => (
                <li key={u.id}>{u.name} · {u.email} · {u.address.city}</li>
            ))}
        </ul>
    );
}

export function OneUser() {
    const [id, setId] = useState(1);
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`${API_URL}/${id}`)
            .then((res) => res.json())
            .then((data) => setUser(data));
    }, [id]);

    return (
        <div className='card'>
            <button onClick={() => setId(id + 1)}>Next user</button>
            <h3>{user ? user.name : "Loading..."}</h3>
        </div>
    );
}
