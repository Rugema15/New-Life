import React from 'react'
import './Footer.css';

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
               <span className="text-logo">
        ruG<span className="logo-red">ema</span>
      </span>
                <p>I am frontend developer from msa</p>

            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                  
                    <input type='email' placeholder='Enter you email'/>

                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>
      <hr/>
      <div className="footer-bottom">
        <div className="footer-bottom-left">© 2023 ruGema. All rights</div>
        <p>Term of Services</p>
        <p>privacy policy</p>
        <p>Connect with me</p>
      </div>
    </div>
  )
}

export default Footer
