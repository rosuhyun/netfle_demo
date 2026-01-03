import React from "react";
import { Alert } from "react-bootstrap";
import MovieSlider from "../../../../common/MovieSlider/MovieSlider";
import { responsive } from "../../../../constants/responsive";
import { useRelatedMoviesQuery } from "../../../../hooks/useRelatedMoives";
import { useParams } from "react-router-dom";

const RelatedMovieSlide = () => {
  const { id } = useParams();
  const { data, isLoading, isError, error } = useRelatedMoviesQuery(id);
  console.log("related?", data);

  if (isError) {
    return <Alert variant="danger">{error.message}</Alert>;
  }
  if (!data || !data.results) {
    // 혹시라도 구조가 다르거나 빈 데이터일 때 대비
    return null;
  }
  return (
    <div  >
      <MovieSlider
        className="pd-5"
        title="Related Movies"
        movies={data.results}
        responsive={responsive}
      />
    </div>
  );
};

export default RelatedMovieSlide;
