import React from 'react'
import { Alert } from 'react-bootstrap'
import MovieSlider from '../../../../common/MovieSlider/MovieSlider';
import { responsive } from '../../../../constants/responsive';
import { useUpcomingMoviesQuery } from '../../../../hooks/useUpcomingMovies';


const UpcomingMovieSlide = () => {
   const{data,isLoading,isError,error}=useUpcomingMoviesQuery()
   


    if(isError){
        return <Alert variant="danger">{error.message}</Alert>
    }
if (!data || !data.results) {
    // 혹시라도 구조가 다르거나 빈 데이터일 때 대비
    return null
}

  return (
    <div >
       <MovieSlider title="Upcoming Movies" movies={data.results} responsive={responsive}/>
    </div>
  )
}

export default UpcomingMovieSlide


