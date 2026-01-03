import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMovieDetailQuery } from "../../hooks/useMovieDetail";
import { Col, Container, Row, Stack } from "react-bootstrap";
import "./MovieDetailPage.style.css";
import { Badge } from "react-bootstrap";
import RelatedMovieSlide from "./components/RelatedMovieSlide/RelatedMovieSlide";
import ReviewMovies from "./components/ReviewMovies/ReviewMovies";
import Banner from "./components/Banner/Banner";
import { responsive } from "../../constants/responsive";




//클릭이 되나?
//클릭하면 상세페이지로 이동이 되나?
//내가 클릭한 카드의 ID의 url이 나오나?
//api 호출이 되나?
//UI 그리기

const MovieDetailPage = () => {
  const { id } = useParams();
  console.log("id?", id);
  const { data, isError, isLoading, error } = useMovieDetailQuery(id);
  console.log("detail?", data);



  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <Alert variant="danger">{error.message}</Alert>;
  }

  return (
    <div>
      <div><Banner /></div>
      <Container className="detail-box mt-5">
        {/* chatgpt - 포스터 상세 화면 설정  */}
        <Row>
          <Col xs="auto">
            {/* 처음보는 div태그 바로 닫기. 다른 방법은? */}
            <div
              className="detail-image"
              style={{
                backgroundImage:
                  "url(" +
                  `https://media.themoviedb.org/t/p/w300_and_h450_face${data.poster_path}` +
                  ")",
              }}
            />
          </Col>
          <Col>
          {data?.genres.length === 0 ? (<div>장르 정보가 없습니다.</div>
        ):(data?.genres.map((genre) => ( <Badge bg="danger"key={genre.id}>{genre.name}</Badge>)))}
            <h1>{data?.title}</h1>
            <h4>{data?.tagline}</h4>
            <div>
              평점:{data?.vote_average} 인기도:{data?.popularity}
            </div>
            <div>줄거리 : {data?.overview}</div>
            <div>예산 : ${Number(data?.budget).toLocaleString()}</div>
            <div>수입 : ${Number(data?.revenue).toLocaleString()}</div>
            <div>출시일 : {data?.release_date}</div>
            <div>상영시간 : {data?.runtime}분</div>
          </Col>
        </Row>
        <Row>
        <Col>
          <RelatedMovieSlide responsive={responsive}/>
        </Col>
      </Row>
      <Row>
        <Col>
          <ReviewMovies title="Reviews"responsive={responsive}/>
        </Col>
      </Row>
      </Container>
      
    </div>
  );
};

export default MovieDetailPage;
