import React, { useEffect, useRef, useState } from "react";
import { Alert } from "react-bootstrap";
import { responsive } from "../../../../constants/responsive";
import { useParams } from "react-router-dom";
import { useReviewMoviesQuery } from "../../../../hooks/useMovieReviews";



const ReviewItem = ({ author, content }) => {
  const [expanded, setExpanded] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      // scrollHeight > clientHeight면 줄임 상태에서 잘린 것
      setOverflow(contentRef.current.scrollHeight > contentRef.current.clientHeight);
    }
  }, []);

  return (
    <div style={{ marginBottom: 16, paddingBottom: 16}}>
      <h5>{author}</h5>

      <p
        ref={contentRef}
        style={{
          whiteSpace: "pre-wrap",
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: expanded ? "unset" : 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {content}
      </p>

      {overflow && (
        <button
          onClick={() => setExpanded((v) => !v)}
          style={{
            background: "none",
            border: "none",
            color: "#ffffff",
            padding: 0,
            cursor: "pointer",
          }}
        >
          {expanded ? "-접기-" : "-더보기-"}
        </button>
      )}
    </div>
  );
};

const ReviewMovies = ({title}) => {
  const { id } = useParams();
  const { data, isLoading, isError, error } = useReviewMoviesQuery(id);
  console.log("review?", data);

  const reviews = data?.results ?? [];

  if (isError) {
    return <Alert variant="danger">{error.message}</Alert>;
  }
  if (!data || !data.results) {
    // 혹시라도 구조가 다르거나 빈 데이터일 때 대비
    return null;
  }
  return <div>
      <h3>{title}</h3>
        {reviews.length === 0 ? (<div>리뷰가 없습니다.</div>
        ):(
        reviews.map((review) => (
        <ReviewItem
            key={review.id}
            author={review.author}
            content={review.content}
            responsive={responsive}
            />)))}
  </div>;
};

export default ReviewMovies;
