function Results({ query }) {
    const names = ["Asha", "Ravi", "Meera", "Kabir"];

    const shown = names.filter((n) => n.toLowerCase().includes(query.toLowerCase()));

    return (
        <ul>
            {shown.map((n) => (
                <li key={n}>{n}</li>
            ))}
        </ul>
    );
}

export default Results;