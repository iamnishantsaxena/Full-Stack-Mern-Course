import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function UserDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function load() {
            setLoading(true);
            try {
                const res = await fetch(`${API_URL}/${id}`);
                if (!res.ok) throw new Error("HTTP " + res.status);
                setUser(await res.json());
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="error">Something went wrong: {error}</p>;

    return (
        <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <Link to="/users">Back to users</Link>
        </div>
    );
}

export default UserDetails;