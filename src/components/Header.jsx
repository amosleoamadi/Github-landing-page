import React from 'react'
import './HeaderStyle.css'
import Button from './Button'
import img1 from '../assets/github_PNG83.png'
import img2 from '../assets/download.png'

const Header = () => {
  return (
    <div className='git_header'>
      <article className='header-wrapper'>
        <div className='theImage-wrapper'>
          <img src={img1} alt="" />
        
          <div className='InfoAbt_page'>
            <ul>
              <li>Product</li>
              <li>Solutions</li>
              <li>Resources</li>
              <li>Open Source</li>
              <li>Enterprice</li>
              <li>Pricing</li>
            </ul>
          </div>
        </div>
        <div className='searchBar'>
          <div className='jumpTo'>
            <img src={img2} alt="" />
            Search or jump to...
          </div>
          <div>
            <Button className="signIn_btn" text="Sign in"/>  
            <Button className="signUp_btn" text="Sign up"/>
          </div>
        </div>
      </article>
    </div>
  )
}

export default Header