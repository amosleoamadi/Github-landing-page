import React from 'react'
import './Footer.css'

export const Footer = () => {
  return (
    <div>
            <footer className='footer_container'>
                <article className='footer_container_wrapper'>
                   <h2 className='Uber_footer'>GitHub</h2>
                   <p><span className='Visit_help_center'>Visit Help Center</span></p>
                   <div className='list_container'>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1  className='h1_footer'>Company</h1></li>
                            <li>About us</li>
                            <li>Our offerings</li>
                            <li>Newsroom</li>
                            <li>Investors</li>
                            <li>Blog</li>
                            <li>Careers</li> 
                        </ul>
                      </section>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1 className='h1_footer'>Products</h1></li>
                            <li>Ride</li>
                            <li>Drive</li>
                            <li>Eat</li>
                            <li>Uber Freight</li>
                            <li>Gift cards</li>
                            <li>Uber Health</li>
                        </ul>
                      </section>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1  className='h1_footer'>Global citizenship</h1></li>
                            <li>Safty</li>
                            <li>Sustainability</li>
                        </ul>
                      </section>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1  className='h1_footer'>Travel</h1></li>
                            <li>Reserve</li>
                            <li>Airports</li>
                            <li>Cities</li>
                        </ul>
                      </section>
                   
                   </div>
                  
                </article>
                 <div className='icon_holder'>
                     <div className='icon_left'>
                         <i class="fa-brands fa-facebook"></i>
                         <i class="fa-brands fa-x-twitter"></i>
                         <i class="fa-brands fa-youtube"></i>
                         <i class="fa-brands fa-linkedin"></i>
                         <i class="fa-brands fa-instagram"></i>
                     </div>
                     <div className='icon_right'>
                       <p className='english'><span><i class="fa-solid fa-globe"></i></span>English</p>
                       <p className='english'><span><i class="fa-solid fa-location-dot"></i></span>Ibadan</p>
                     </div>
                   </div>
                   
                   <footer className='end_footer'>
                     <div className='copy'>
                      <p> &copy; 2025 Uber Technologies Inc.</p>
                     </div>
                     <div className='terms'>
                          <p>Privacy</p>
                          <p>Accessibility</p>
                          <p>Terms</p>
                     </div>
                   </footer>
            </footer>

        </div>
  )
}
export default Footer