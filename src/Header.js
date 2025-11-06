import React from 'react'
import './css/HeadFoot.css'
import {Link} from 'react-router-dom'

const Header = () => {
  return (
    <div className='header'>
        <div className="logo-cont">
            <img src="https://static.vecteezy.com/system/resources/previews/004/204/922/non_2x/food-logo-template-design-icon-illustration-vector.jpg" alt="Photo"/>
        </div>
        <div>
            <ul className='header-item'>
              <Link to='/'><li>Home</li></Link>
              <Link to='/about'><li>About</li></Link>
              <Link to='/contact'><li>Contact</li></Link>
            </ul>
        </div>
    </div>
  )
}

export default Header