function SearchBar({query, onChange}) {
  return <input value={query} onChange={(e) => onChange(e.target.value)} />;
}

export default SearchBar;