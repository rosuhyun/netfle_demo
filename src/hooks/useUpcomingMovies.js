import { useQuery } from "@tanstack/react-query";
import api from "../utils/Api";

const fetchUpcomingMovies=()=>{
    return api.get(`https://api.themoviedb.org/3/movie/upcoming`)
}

export const useUpcomingMoviesQuery=()=>{
    return useQuery({
        queryKey:['movie-upcoming'],
        queryFn:fetchUpcomingMovies,
        select:(result)=>result.data
    })
}