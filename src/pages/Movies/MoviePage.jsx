import React, { useMemo, useState } from 'react'
import { useSearchMovieQuery } from '../../hooks/useSearchMovie'
import { useSearchParams } from 'react-router-dom'
import { Col, Container, Dropdown, Row } from 'react-bootstrap'
import Moviecard from '../../common/MoiveCard/Moviecard'
import ReactPaginate from 'react-paginate';
import "./MoviePage.style.css";
import { useMovieGenreQuery } from '../../hooks/useMovieGenre'


 




//경로 2가지
//nav바에서 클릭해서 온경우 -> popular movie 보여주기
//keyword를 입력해서 온경우 -> keyword와 관련된 영화들을 보여줌

//페이지네이션 설치
//page state 만들기
//페이지네이션 클릭할때마다 page바꿔주기
//page값이 바뀔때마다 useSearchMovie에 page까지 넣어서 fetch

const MoviePage = () => {
  const[query,setQuery] = useSearchParams()
  const[page,setPage] = useState(1)
  const [sortOrder, setSortOrder] = useState("popular_desc"); 
  const [selectedGenreId, setSelectedGenreId] = useState(null);
  const keyword=query.get('q')
  

  
  
  const{data,isLoading,isError,error}=useSearchMovieQuery({keyword, page})
  const { data: genres } = useMovieGenreQuery();
 

  const sortedMovies = React.useMemo(() => {
  if (!data?.results) return [];

  const movies = [...data.results]; // ✅ 복사

  if (sortOrder === "popular_desc") {
    return movies.sort((a, b) => b.popularity - a.popularity);
  }

  if (sortOrder === "popular_asc") {
    return movies.sort((a, b) => a.popularity - b.popularity);
  }

  return movies;
}, [data?.results, sortOrder]);

 const filteredMovies = useMemo(() => {
  const list = sortedMovies; // 이미 정렬된 리스트

  if (!selectedGenreId) return list; // 선택 안 했으면 전체

  return list.filter((m) => (m.genre_ids ?? []).includes(selectedGenreId));
}, [sortedMovies, selectedGenreId]);
  
  const handlePageClick=({selected})=>{
      setPage(selected + 1);
  };
  console.log("ddd",page)
    if(isLoading){
        return <h1>Loading...</h1>
    }

    if(isError){
        return <Alert variant="danger">{error.message}</Alert>
    }

    

  return (
    <Container>
      <div className="d-flex my-4 gap-3">
          <Dropdown>
      <Dropdown.Toggle variant="danger" id="dropdown-basic">
        정렬기준
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={() => setSortOrder("popular_desc")}>인기 많은순</Dropdown.Item>
        <Dropdown.Item onClick={() => setSortOrder("popular_asc")}>인기 적은순</Dropdown.Item>
        
      </Dropdown.Menu>
    </Dropdown>
        <Dropdown>
      <Dropdown.Toggle variant="danger" id="dropdown-basic">
        장르별 검색
      </Dropdown.Toggle>

      <Dropdown.Menu>
          {genres?.map((g) => (
      <Dropdown.Item key={g.id} onClick={() => setSelectedGenreId(g.id)}>
        {g.name}
      </Dropdown.Item>
    ))}
        
      </Dropdown.Menu>
    </Dropdown>
    </div>
     
       
 
      <Row>
        {/* <Col lg={4}xs={12}>필터</Col> */}
        <Col lg={8}xs={12}>
        <Row>
{filteredMovies.map((movie,index)=>
          <Col key={movie.id} lg={4} xs={12}>
          <Moviecard movie={movie}/>
          </Col>)}
        </Row>
            <ReactPaginate
        nextLabel="next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={3}
        marginPagesDisplayed={2}
        pageCount={data?.total_pages} // 전체페이지 몇개인지
        previousLabel="< previous"
        pageClassName="page-item"
        pageLinkClassName="page-link"
        previousClassName="page-item"
        previousLinkClassName="page-link"
        nextClassName="page-item"
        nextLinkClassName="page-link"
        breakLabel="..."
        breakClassName="page-item"
        breakLinkClassName="page-link"
        containerClassName="pagination"
        activeClassName="active"
        renderOnZeroPageCount={null}
        forcePage={page-1}
      />
        </Col>
      </Row>
      </Container>
  )
}

export default MoviePage