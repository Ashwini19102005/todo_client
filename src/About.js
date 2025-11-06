import React, { useState } from 'react'
import './css/About.css'

const About = () => {
  const[count,setCount]=useState(0)
  function increment(){
    setCount(count+1)
  }
  return (
    <div className='about'>
      <h1>Your Orders</h1>
      <div className='counter'>
        <h1>{count}</h1>
      <button onClick={increment}>Place Order</button>
      </div>
    </div>
  )
}

export default About

