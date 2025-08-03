import React from 'react'
import './SubFollowStyle.css'
import guard from '../assets/guard.png'
import HeroSec from '../assets/hero-64ecd484397f.webp'

const SubFollow = () => {
  return (
    <div className='sub_section'>
      <article className='section_wrapper'>
        <div className='theHead'>
          <img src={guard} alt="" />
          <h2>Built-in application security where found means fixed</h2>
          <p>Use AI to find and fix vulnerabilities—freeing your teams to ship more secure software faster.</p>
        </div>
        <div className='sub_section_wrapper'>
          <div className='sub_sec_wrap'>
            <div className='section'>
              <h4>Apply fixes in seconds.<span>Spend less time fixing vulnerabilities and more time building features with Copilot Autofix.</span></h4>
              <a href="#">Explore GitHub Advanced Security</a>
            </div>  
          </div>
          <div className='wrap_sec'>
            <div className='sub_wrap'>
              <img src={HeroSec} alt="" />
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export default SubFollow