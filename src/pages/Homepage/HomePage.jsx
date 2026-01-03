import React, { Suspense } from 'react'
import Banner from './components/Banner/Banner'
import PopularMovieSlide from './components/PopularMovieSlide/PopularMovieSlide'
import TopMovieSlide from './components/TopMovieSlide/TopMovieSlide'
import UpcomingMovieSlide from './components/UpcomingMovieSlide/UpcomingMovieSlide'
 


//1.배너 => popular 영화를 들고와서 첫번째 아이템을 보여주자
//2.popular movie
//3.top rated movie
//4. upcoming movie
const HomePage = () => {
  return (
    <div className="px-5">
        <Suspense fallback={<h1>Loading...</h1>}>
             <Banner/>
        <PopularMovieSlide/>
        <TopMovieSlide/>
        <UpcomingMovieSlide/>
        </Suspense>
       
    </div>
  )
}

export default HomePage