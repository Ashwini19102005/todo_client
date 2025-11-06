import React, { useState } from 'react'
import './css/Home.css'
import food from './assets/food1.jpg'
import food2 from './assets/food2.webp'

const Home = () => {
  const[pic,setPic] = useState(food)
  function changepic(){
    setPic(food2)
  }
  function back(){
    setPic(food)
  }
  return (
    <div className='home'>
      <h2>Fresh. Tasty. Made with Love.</h2>
      <div>
        <img src={pic} alt='photo' onMouseEnter={changepic} onMouseLeave={back}/>
      </div>
    </div>
  )
}

export default Home