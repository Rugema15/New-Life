import React from 'react'
import './Contact.css';
import email from './email.jpg';
import contact from './contact.jpg';
import location from './location.jpg'
const Contact = () => {
  return (
    <div className='contact'>
        <div className="contact-title">
            <h1>Get in touch</h1>
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1> Let Talk </h1>
                <p> I'm currently avaliable to take on new project ,so feel free to send me a message about anything that you want on . you can cantact anytime.</p>
                
                <div className="contact-details">
                    <div className="contact-detail">
                        <img src={email} alt="" /><p> hirwaaime714@gmail.com</p>
                    </div>
                     <div className="contact-detail">
                        <img src={contact} alt="" /><p>(+250)780441260</p>
                     </div>
                      <div className="contact-detail">
                        <img src={location} alt="" /><p>Rwanda,Musanze,Muhoza</p>
                      </div>
                </div>
            </div>
        </div>
        <form className="contact-right">
          <label htmlFor="">Your Name</label>
          <input type="text" placeholder='Enter your name' name='names' />
          <label htmlFor="">Your Email</label>
          <input type="text" placeholder='Enter your Email' name='names' />
          <textarea name="message" rows="8"placeholder='Enter your message'></textarea>
          <button className='contact-submit'>Submit Now</button>
        </form>
      
    </div>
  )
}

export default Contact
