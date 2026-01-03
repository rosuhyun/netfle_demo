import { useQuery } from "@tanstack/react-query";
import api from "../utils/Api";
import { useParams } from "react-router-dom";

const fetchMovieVideos = (id) => {
  return api.get(`/movie/${id}/videos`);
};

export const useMovieVideosQuery = (id) => {
  return useQuery({
    queryKey: ["movie-video", id],
    queryFn: () => fetchMovieVideos(id),
    select: (result) => result.data,
  });
};
