import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

export const Player = () => {

  const {id} = useParams(); //to use the id of any movies and to permit us to put id in the api url
  const navigate = useNavigate (); //use for navigation the back arrow will be fonctional
  const [apiData, setApiData] = useState ({
    name: "",
    key: "",
    published_at: "",
    typeof: ""
  });

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMDZmZjc0ZTEwNzQ1N2U4OTY3NWU5YzU5YWU3ZDc0NiIsIm5iZiI6MTc3MDAyOTYxNC40NTEsInN1YiI6IjY5ODA4MjJlZGM3ZTc5MWJlYjhjM2FkYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.a8pw0FpGBpeWeurLN2ykj8fbwCxFPbU2T2ZKF-Uj1W8'
  }
};

useEffect(()=> {
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options) //thanks to useParams
    .then(res => res.json())
    .then(res => setApiData(res.results[0])) //we give the data for the first object
    .catch(err => console.error(err));
},[])

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick ={() => {navigate(-2)}}/> 
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
      </iframe>
    </div>
  )
}
