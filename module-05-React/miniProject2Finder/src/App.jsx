import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import ShowCard from './components/ShowCard'

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);


  async function handleSearch(text) {
    if(!text.trim()) return;
    setLoading(true); setError(null); setSearched(true);
    try {
      const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(text)}`;
      const res = await fetch(url);
      if(!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      setShows(data.map((item) => item.show));
    } catch(err) {
      setError(err.message);
    } finally {
        setLoading(false);
    }

  }

  return (
    <div className='app'>
        <h1>Show Finder</h1>
        <SearchBar onSearch={handleSearch}/>
        {loading && <p>Loading...</p>}
        {error && <p className='error'>Something went wrong: {error}</p>}
        {searched && !loading && !error && shows.length === 0 && (
          <p>No Shows found. try another name.</p>
        )}
        <div className='grid'>
          {shows.map((show) => (
            <ShowCard key={show.id} {...show} />
          ))}
        </div>
    </div>
  )
}

export default App
