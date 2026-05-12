import React from 'react'

const FilterGroup = ({minRating, onRatingClick, ratings}) => {
    return (
        <ul className='align_items movie_filter'>
            {
                ratings.map(rate => <li className={minRating === {rate} ? 'movie_filter_item active' : 'movie_filter_item'} key={rate} onClick={() => onRatingClick(rate)}>{rate}+ star</li>)
            }
            {/* <li className='movie_filter_item active' onClick={() => handleFilter(8)}>8+ star</li> */}
            {/* <li className={minRating === 8 ? 'movie_filter_item active' : 'movie_filter_item'} onClick={() => onRatingClick(8)}>8+ star</li>
            <li className={minRating === 7 ? 'movie_filter_item active' : 'movie_filter_item'} onClick={() => onRatingClick(7)}>7+ star</li>
            <li className={minRating === 6 ? 'movie_filter_item active' : 'movie_filter_item'} onClick={() => onRatingClick(6)}>6+ star</li> */}
        </ul>
    )
}

export default FilterGroup
