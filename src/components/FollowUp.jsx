import React from 'react'
import './FollowStyle.css'

const FollowUp = () => {
  return (
    <div className='theFollowUp'>
      <article className='wrapper_content'>
        <div className='writeUp'>
          <nav> 
            <h3>Work 55% faster.<span> Increase productivity with AI-powered coding assistance, including code completion, chat, and more.</span></h3>

            <a href="#">Explore GitHub Copilot</a>
          </nav>   
        </div>
        <div className='writeUp2'>
          <div className='firstPart'>
            <nav>
              <h3>duolingo</h3>
              <p>Duolingo boosts developer speed by 25% with GitHub Copilot</p>
              <a href="#">Read customer story</a>
            </nav>
          </div>
          <div className='secondPart'>
            <nav>
              <h3>Gartner</h3>
              <p>2024 Gartner® Magic Quadrant™ for AI Code Assistants</p>
              <a href="#">Read industry report</a>
            </nav>
          </div>
        </div>
      </article>
    </div>
  )
}

export default FollowUp