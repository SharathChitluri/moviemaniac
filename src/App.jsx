import React from 'react'
import'./app.css'

import Fire from "./assets/fire.png"
import Star from "./assets/glowing-star.png"
import Party from "./assets/partying-face.png"
import Navbar from './components/Navbar/Navbar'
import MovieList from './components/MovieList/MovieList'

const App = () => {
  return (
    <div className='app'>
        <Navbar/>      
        <MovieList type="popular" title="popular" emoji={Fire}/>
        <MovieList type="top_rated" title="top_rated" emoji={Star}/>
        <MovieList type="upcoming" title="upcoming" emoji={Party}/>
    </div>
  )
}

export default App
