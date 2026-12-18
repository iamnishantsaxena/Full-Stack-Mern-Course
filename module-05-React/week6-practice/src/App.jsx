// import { useState, useEffect } from 'react'
import './App.css'
// import SearchBar from "./components/SearchBar"
// import Results from "./components/Results"
// import NameBox from "./components/NameBox"

import { Routes, Route, Link } from 'react-router';
import Home from "./pages/Home"
import About from "./pages/About"
import NotFound from './pages/NotFound'
import UserDetails from './pages/UserDetails';
import Users from "./pages/Users"

function App() {

  return (
    <>
      <nav>
          <Link to="/"></Link>
          <Link to="/about"> </Link> 
      </nav>
      <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path="/users" element={<Users />} />
          <Route path="/user/:id" element={<UserDetails />} />
          <Route path='*' element={<NotFound/>} />
      </Routes>
    </>
  )
}


export default App
