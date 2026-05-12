import React from 'react'

import './MovieCard.css'
import Star from '../../assets/glowing-star.png'
const MovieCard = ({movie}) => {
  return (
    <a href={`https://www.themoviedb.org/movie/${movie.id}`} target='_blank' className='movie_card'>
      {/* <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/action-movie-poster-template-design-0f5fff6262fdefb855e3a9a3f0fdd361_screen.jpg?ts=1700270983" */}
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt="movie poster" className='movie_poster' />
 
      <div className="movie_details">
        <h3 className="movie_details_heading">{movie.original_title}</h3>
        <div className="align_items movie_date_rate">
          <p>{movie.release_date}</p>
          <p className='align_center'>{movie.vote_average}
            <img
              src={Star}
              alt='rating icon'
              className='card_emoji'
            />
          </p>
        </div>
        <p className='movie_description'>
          {movie.overview.slice(0, 100)+"..."}
          
        </p>
      </div>
    </a>
  );
}

export default MovieCard
