import React from 'react'
import Alert from 'react-bootstrap/Alert';
import { useMovieDetailQuery } from '../../../../hooks/useMovieDetail';
import { useParams } from 'react-router-dom';
import { Button, Modal } from 'react-bootstrap';
import YouTube from 'react-youtube';
import { useMovieVideosQuery } from '../../../../hooks/useMovieVideos';
import "./Banner.style.css";



function MyVerticallyCenteredModal(props) {
    const { id } = useParams();
    const {data} = useMovieVideosQuery(id)
    console.log("movie-videos", data)

    const opts = {
      
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      },
    };
    const onPlayerReady = (event) => {
//   event.target.pauseVideo();
};

const videosKey = data?.results?.[0]?.key;
  return (
    <Modal
      {...props}
    //   size="lg"
    //   aria-labelledby="contained-modal-title-vcenter"
    //   centered
     centered
     fullscreen="sm-down"
  dialogClassName="video-modal"
  contentClassName="video-modal-content"
  backdrop="static"
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0">
  {videosKey ? (
    <div className="video-wrapper" >
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
        <YouTube
          videoId={videosKey}
          opts={opts}
          style={{ width: "100%", height: "100%" }}
          iframeClassName="youtube-iframe"
        />
      </div>
    </div>
  ) : (
    <div className="text-white text-center p-4">예고편이 없습니다.</div>
  )}
</Modal.Body>
      {/* <Modal.Body>
        
        
          <YouTube videoId={videosKey} opts={opts} onReady={onPlayerReady} />
        
      </Modal.Body> */}
      <Modal.Footer>
        {/* <Button onClick={props.onHide}>Close</Button> */}
      </Modal.Footer>
    </Modal>
  );
}


const Banner = () => {
    const { id } = useParams();
    const {data, isLoading,isError,error} = useMovieDetailQuery(id)
    console.log("detail-banner", data)
   const [modalShow, setModalShow] = React.useState(false);
   
    
    
    if(isLoading){
       return <h1>Loading...</h1>
    }
    if(isError){
        return <Alert variant='danger'>{error.message}</Alert>
    }
  return (
    <div style={{
        backgroundImage :"url("+`https://media.themoviedb.org/t/p/w300_and_h450_face${data.poster_path}`+")",
    }}
    className="banner"
    >
        <div className="text-white banner-text-area">
            <h1>{data.title}</h1>
            <p>{data.overview}</p>
            <Button variant="light" onClick={() => setModalShow(true)}>
        예고편 보기
        
      </Button>

      <MyVerticallyCenteredModal
        show={modalShow}
        onHide={() => setModalShow(false)}
      />
      
        </div>
        
    </div>
   
  )
  
}
 
// class Example extends React.Component {
//   render() {
//     const opts = {
//       height: '390',
//       width: '640',
//       playerVars: {
//         // https://developers.google.com/youtube/player_parameters
//         autoplay: 1,
//       },
//     };

//     return <YouTube videoId="2g811Eo7K8U" opts={opts} onReady={this._onReady} />;
//   }

//   _onReady(event) {
//     // access to player in all event handlers via event.target
//     event.target.pauseVideo();
//   }
// }

export default Banner
