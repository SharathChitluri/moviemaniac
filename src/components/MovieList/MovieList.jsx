import React, { useEffect, useState } from 'react'
import _ from 'lodash'

import "./MovieList.css"
import MovieCard from './MovieCard'
import FilterGroup from '../FilterGroup'
// import Star from '../../assets/glowing-star.png'
// import Party from '../../assets/partying-face.png'

const MovieList = ({type, title, emoji}) => {
    const [movies, setMovies] = useState([])
    const [filterMovies, setFilterMovies] = useState([])
    const [minRating, setMinRating] = useState(0)
    const [sort, setSort] = useState({
        by: "default",
        order: "asc"
    })

    useEffect(() => {
        fetchMovies();
    }, []);

    useEffect(() => {
        if(sort.by !== "default"){
            const sortedMovies = _.orderBy(filterMovies, [sort.by], [sort.order])
            setFilterMovies(sortedMovies)
        }
    }, [sort])

    const fetchMovies = async () => {
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${type}?api_key=237b19e9b4613281bfc0591476656d69`
        )
        console.log(response)
        // .then((res) => res.json())
        // .then((data) => console.log(data));
        // console.log(response)
        const data = await response.json()
        // console.log(data);
        setMovies(data.results)
        setFilterMovies(data.results)
    }

    const handleFilter = rate => {
        if (rate === minRating) {
            setMinRating(0)
            setFilterMovies(movies)
        } else {


            setMinRating(rate)

            const filtered = movies.filter(movie => movie.vote_average >= rate)
            setFilterMovies(filtered);
        }
    }
    const handleSort = e => {
        const {name, value} = e.target;
        setSort(prev => ({...prev, [name]: value}))
    }

    // console.log(sort);

    return (
        <section className='movie_list' id={type}>
            <header className='align_items movie_list_header'>
                <h2 className='align_items movie_list_heading'>
                    {title}{" "}
                    <img src={emoji} alt={`${emoji} icon`} className='navbar_emoji' />
                </h2>
                <div className='align_items movie_list_fs'>
                    <FilterGroup minRating={minRating} onRatingClick={handleFilter} ratings={[8,7,6]}/>

                    <select name="by" id="" onChange={handleSort} value={sort.by} className="movie_sorting">
                        <option value="default">SortBy</option>
                        <option value="release_date">Date</option>
                        <option value="vote_average">Rating</option>
                    </select>
                    <select name="order" id="" onChange={handleSort} value={sort.order} className="movie_sorting">
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </div>
                {/* <h2 className='movie_list_heading'>Top Rated<img src={Star} alt='Star emoji' className='navbar_emoji'/></h2> */}
                {/* <h2 className='movie_list_heading'>Upcoming<img src={Party} alt='partying face emoji' className='navbar_emoji'/></h2> */}
            </header>
            <div className="movie_cards">
                {/* <MovieCard /> */}
                {
                    filterMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)
                }
            </div>
        </section>
    )
}

export default MovieList
