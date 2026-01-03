import React from 'react'
import { Badge } from 'react-bootstrap'
import "./Movie.style.css" 
import { useMovieGenreQuery } from '../../hooks/useMovieGenre'
import { useNavigate, useParams } from 'react-router-dom'


const Moviecard = ({movie}) => {

  const {data:genreData}=useMovieGenreQuery()
  const showGenre=(genreIdList)=>{
      if(!genreData)return[]
      const genreNameList=genreIdList.map((id)=>{
        const genreObj = genreData.find((genre)=>genre.id===id)
        return genreObj.name;
      })

      return genreNameList
  }

   const navigate=useNavigate()
    const goToMD=()=>{
        navigate(`/movies/${movie.id}`)
    }

    // const{id}=useParams()
    // console.log("id?",id)
  
  return (
    <div onClick={goToMD} style={{backgroundImage:"url("+`https://media.themoviedb.org/t/p/w440_and_h660_face${movie.poster_path}`+")"}}
        className="movie-card"
    >
    
    <div className="overlay p-2" >
        <h1>{movie.title}</h1>
        {showGenre(movie.genre_ids).map((id)=><Badge bg="danger">{id}</Badge>)}
        <div>평점 : {movie.vote_average}</div>
        <div>좋아요 : {movie.popularity}</div>
        <div>{movie.adult?'over18':'under18'}</div>
    </div>
    
    
    </div>
  )
}

export default Moviecard