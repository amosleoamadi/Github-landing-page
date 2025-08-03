import React from 'react'
import './NextStyle.css'
import image1 from '../assets/accordion.webp'

const NextUp = () => {
  return (
    <div className='thenext'>
     <article className='next_wrapper'>
      <div className='workflow'>
        <div className="workflow-container">
          <h2>Automate any workflow</h2>
          <p>Optimize your process with simple and secured CI/CD.</p>
          <a href="#">Discover GitHub Actions →</a>

          <div className="workflow-section">
            <div className="workflow-item">
              <span>Get up and running in seconds</span>
              <span className="plus">+</span>
            </div>
            <div className="workflow-item">
              <span>Build on the go</span>
              <span className="plus">+</span>
            </div>
            <div className="workflow-item">
              <span>Integrate the tools you love</span>
              <span className="plus">+</span>
            </div>
          </div>
        </div>

        <div className='flow-work'>
          <img src={image1} alt="" />
        </div>
      </div>
     </article>
    </div>
  )
}

export default NextUp