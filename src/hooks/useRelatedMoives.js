import { useQuery } from "@tanstack/react-query";
import api from "../utils/Api";

const fetchRelatedMovies = (id) => {
  return api.get(`/movie/${id}/similar`);
};

export const useRelatedMoviesQuery = (id) => {
  return useQuery({
    queryKey: ["movie-related", id],
    queryFn: () => fetchRelatedMovies(id),
    select: (result) => result.data,
  });
};
