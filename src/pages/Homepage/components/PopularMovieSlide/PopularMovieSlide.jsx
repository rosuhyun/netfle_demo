import React from 'react'
import { usePopularMoviesQuery } from '../../../../hooks/usePopularMovies'
import { Alert } from 'react-bootstrap'
import MovieSlider from '../../../../common/MovieSlider/MovieSlider';
import { responsive } from '../../../../constants/responsive';





const PopularMovieSlide = () => {

    const{data,isLoading,isError,error}=usePopularMoviesQuery()

    if(isError){
        return <Alert variant="danger">{error.message}</Alert>
    }
    if (!data || !data.results) {
    // 혹시라도 구조가 다르거나 빈 데이터일 때 대비
    return null
}
  return (
    <div >
       <MovieSlider title="popular Movies" movies={data.results} responsive={responsive}/>
    </div>
  )
}

export default PopularMovieSlide