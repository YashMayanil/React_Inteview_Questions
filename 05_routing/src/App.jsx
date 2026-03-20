import React from 'react'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'

import Home from "./Routing/Home.jsx"
import Contact from "./Routing/Contact.jsx"
import About from "./Routing/About.jsx"

const App = () => {
  return (
    <BrowserRouter>

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App