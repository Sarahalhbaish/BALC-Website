import React from 'react'
import '../CSS/SignIn.css'

const SignIn = () => {
  return (
    <div className="signin-container">
        <div className="top-bar">
            <span>Don't have an account?</span>
            <button className="signup-btn">Sign Up</button>
        </div>
        <h1>Sign In</h1>
        
        <form className="SignUp-Form">
            <input type="email" placeholder="Email Address" />
            <input type="password" placeholder="Password" />
        </form>
        <button type="submit" className="submit-btn">Sign In</button>
        <div className="agreement-checklist">
          <label>
            <input type="checkbox" />
            <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
          </label>
        </div>
    </div>
  )
}

export default SignIn