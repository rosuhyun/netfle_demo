import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Outlet, useNavigate } from 'react-router-dom';



const AppLayout = () => {
  const [keyword, setKeyword] =useState("")
  const navigate= useNavigate()

  const searchByKeyword=(event)=>{
    event.preventDefault()
    //url을 바꿔주기
    navigate(`/movies?q=${keyword}`);
    setKeyword("");
  }
  return (
    <div>
        <Navbar expand="lg" className="bg-black" data-bs-theme="dark">
      <Container fluid>
        <Navbar.Brand href="#">
            <img src="/Netflix_Logo_RGB.png" 
            alt="로고"
            width="93px"
            className="d-inline-block align-top"
            />
            </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll" >
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link onClick={()=>navigate("/")} className="text-white">Home</Nav.Link>
            <Nav.Link onClick={()=>navigate("/movies")} className="text-white">Movies</Nav.Link>
           
          
          </Nav>
          <Form className="d-flex" onSubmit={searchByKeyword}>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={keyword}
              onChange={(event)=>setKeyword(event.target.value)}
            />
            <Button variant="outline-danger" type="submit">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <Outlet/>
    </div>
    
    
  )
}

export default AppLayout