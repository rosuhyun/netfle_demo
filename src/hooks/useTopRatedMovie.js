import { useQuery } from "@tanstack/react-query";
import api from "../utils/Api";

const fetchTopRatedMovies=()=>{
    return api.get(`https://api.themoviedb.org/3/movie/top_rated`)
}

export const useTopRatedMoviesQuery=()=>{
    return useQuery({
        queryKey:['movie-top'],
        queryFn:fetchTopRatedMovies,
        select:(result)=>result.data
    })
}