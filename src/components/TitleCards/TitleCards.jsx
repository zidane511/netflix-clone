
import React, { useEffect,useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/cards_data'
import {Link} from 'react-router-dom'

export const TitleCards = ({title, category}) => {

  const [apiData, setApiData] = useState ([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMDZmZjc0ZTEwNzQ1N2U4OTY3NWU5YzU5YWU3ZDc0NiIsIm5iZiI6MTc3MDAyOTYxNC40NTEsInN1YiI6IjY5ODA4MjJlZGM3ZTc5MWJlYjhjM2FkYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.a8pw0FpGBpeWeurLN2ykj8fbwCxFPbU2T2ZKF-Uj1W8'
  }
};

  const handlewheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(()=> {

   fetch(`https://api.themoviedb.org/3/movie/${category? category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
    cardsRef.current.addEventListener('wheel', handlewheel);
  },[])

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+ card.backdrop_path} alt=""/>
            <p>{card.original_title}</p>
          </Link> //Link to permit us to get the id of the movie card, and we import via react-router-dom
        })}
      </div>
    </div>
  )
}
