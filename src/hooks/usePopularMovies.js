import { useQuery } from "@tanstack/react-query";
import api from "../utils/Api";

const fetchPopularMovies=()=>{
    return api.get(`https://api.themoviedb.org/3/movie/popular`)
    
}

export const usePopularMoviesQuery=()=>{
    return useQuery({
        queryKey:['movie-popular'],
        queryFn:fetchPopularMovies,
        select:(result)=>result.data
    })
}