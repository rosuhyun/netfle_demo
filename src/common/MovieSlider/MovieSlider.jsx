import React from 'react'
import "./MovieSlider.style.css"
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Moviecard from '../MoiveCard/Moviecard';




const MovieSlider = ({title,movies, responsive}) => {
  return (
    <div className="fw-bold pt-5"> 
        <h3>{title}</h3>
        
        <Carousel
        infinite={true}
        centerMode={true}
        itemClass="movie-slider p-2"
        containerClass="react-multi-carousel-list carousel-container"
        responsive={responsive}
        >
  {movies.map((movie,index)=><Moviecard movie={movie} key={index}/>)}
</Carousel>

</div>
  )
}

export default MovieSlider