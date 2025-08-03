import React from 'react'
import './HomeStyle.css'

const HomePage = () => {
  return (
    <div className='Home'>
      <article className='wrapper_content'>
        <div className='writeUp'>
          <nav> 
            <h3>Your workflows, your way.<span>Plan effectively with an adaptable spreadsheet that syncs with your work.</span></h3>

            <a href="#">Jump into GitHub Projects</a>
          </nav>   
        </div>
        <div className="basic_writeUp">
          <nav>
              <h3>☎</h3>
              <p className='up'>It helps us onboard new software engineers and get them productive right away. We have all our source code, issues, and pull requests in one place... GitHub is a complete platform that frees us from menial tasks and enables us to do our best work.</p>
              <div className='basic_down'>
                <h5>Fabian Faulhaber</h5>
                <p className='down'>Application manager at Mercedes-Benz</p>
              </div>  
          </nav>
        </div>
      </article>
    </div>
  )
}

export default HomePage