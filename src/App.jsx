import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import HomePage from './pages/Homepage/HomePage'
import MovieDetailPage from './pages/MovieDetail/MovieDetailPage'
import MoviePage from './pages/Movies/MoviePage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import 'bootstrap/dist/css/bootstrap.min.css';


//홈페이지
//영화 전체보여주는 페이지(서치) /movies
//영화 디테일 페이지 /movies/:id
function App() {
 

  return (
    <>
      <Routes>
        <Route path='/' element={<AppLayout/>}>
          <Route index element={<HomePage/>}/>
          <Route path="movies">
            <Route index element={<MoviePage/>}/>
            <Route path=":id" element={<MovieDetailPage/>}/>
          </Route> 
        </Route>
        <Route path="*" element={<NotFoundPage/>}/>
      </Routes>

      
    </>
  )
}

export default App
