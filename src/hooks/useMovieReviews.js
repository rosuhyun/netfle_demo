import { useQuery } from "@tanstack/react-query";
import api from "../utils/Api";

const fetchReviewMovies = (id) => {
  return api.get(`/movie/${id}/reviews`);
};

export const useReviewMoviesQuery = (id) => {
  return useQuery({
    queryKey: ["movie-review", id],
    queryFn: () => fetchReviewMovies(id),
    select: (result) => result.data,
  });
};
