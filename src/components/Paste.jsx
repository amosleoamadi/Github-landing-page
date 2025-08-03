import React from 'react'
import './Paste.css'
import mid from '../assets/mid.png'
import Hero from '../assets/hero-961322485af6.webp'

const Paste = () => {
  return (
    <div className='sob_section'>
       <article className='section-wrap'>
              <div className='the_Head'>
                <img src={mid} alt="" />
                <h2>Work together, achieve more</h2>
                <p>Collaborate with your teams, use management tools that sync with your projects, and code from anywhere—all on a single, integrated platform.</p>
              </div>
              <div className='_section_wrapper'>
                <div className='wrap_section'>
                  <img src={Hero} alt="" />
                </div>
              </div>
            </article>
    </div>
  )
}

export default Paste