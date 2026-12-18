import { useState, useEffect } from "react";
import { Link } from "react-router";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        async function load() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(API_URL);
                if (!res.ok) throw new Error("HTTP " + res.status);
                setUsers(await res.json());
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [reloadKey]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="error">Something went wrong: {error}</p>;

    return (
        <div>
            <button onClick={() => setReloadKey(reloadKey + 1)}>Reload</button>
            {users.map((u) => (
                <div className="card" key={u.id}>
                    <h3>{u.name}</h3>
                    <p>{u.email}</p>
                    <p>{u.address.city}</p>
                    <Link to={`/user/${u.id}`}>See details</Link>
                </div>
            ))}
        </div>
    );
}

export default Users;