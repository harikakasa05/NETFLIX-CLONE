import React, { useEffect, useRef, useState } from 'react'
import "./Titlecards.css"
import Cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom';


function Titlecards({title, category}) {


  const [apiData, setApiData] = useState([]);

  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMzBlNDkzZjQwYzU1YzE4MDQxYTE5NzQ4Y2IxYzUzNiIsIm5iZiI6MTc3MzIyNzI3NC42MTUsInN1YiI6IjY5YjE0ZDBhZDIxYTQyMGFkZDM3MmE4ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.1NdiMuLeWxzwaCbEv1vJd3h6PQpsvzd6UC2s8O39Wmw'
  }
};



const handlewheel = (event)=>{
   event.preventDefault();
   cardsRef.current.scrollLeft += event.deltaY;
}
useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel',handlewheel)
},[])

  return (
    <div className='titlecards'>
      <h1>{title?title:"popular on netflix"}</h1>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index)=>{
        return <Link to={`/player/${card.id}`} className="card" key={index}>
          <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
          <p>{card.original_title}</p>
        </Link>
        })}
      </div>
    </div>
  )
}

export default Titlecards