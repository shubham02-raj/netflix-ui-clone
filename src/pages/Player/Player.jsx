import React, { useEffect, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";
import cards_data from "../../assets/cards/Cards_data";

const Player = () => {
  const [movieInfo, setMovieInfo] = useState({});
  const { id } = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    fetchDetail(id);
  }, [id]);

  // fetchDetail(id);

   

  function fetchDetail(id) {
    // console.log(id);
    // console.log(id);
    const movieDetails = cards_data.find((dataId) => dataId.link === id);
    // setMovieInfo(movieDetails);
    console.log("Movie details----  " + movieDetails.name);
    console.log("Movie details----  " + movieDetails.date);
    setMovieInfo(movieDetails);
  }

  console.log(JSON.stringify(movieInfo));

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="back_arrow_icon" onClick={()=> navigate("/")} />
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        frameBorder="0"
        width="90%"
        height="90%"
        title="trailer"
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{movieInfo.date}</p>
        <p>{movieInfo.name}</p>
        <p>{movieInfo.type}</p>
      </div>
    </div>
  );
};

export default Player;
