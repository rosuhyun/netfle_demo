import React from 'react'
import { useTopRatedMoviesQuery } from '../../../../hooks/useTopRatedMovie'
import { Alert } from 'react-bootstrap'
import MovieSlider from '../../../../common/MovieSlider/MovieSlider';
import { responsive } from '../../../../constants/responsive';





const TopMovieSlide = () => {

    const{data,isLoading,isError,error}=useTopRatedMoviesQuery()
    

    

    if(isError){
        return <Alert variant="danger">{error.message}</Alert>
    }
    if (!data || !data.results) {
    // 혹시라도 구조가 다르거나 빈 데이터일 때 대비
    return null
}
  return (
    <div >
       <MovieSlider title="Top Rated Movies" movies={data.results} responsive={responsive}/>
    </div>
  )
}

export default TopMovieSlide