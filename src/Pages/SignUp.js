import React, { useState } from 'react'
import '../CSS/SignIn.css'
import { MdEmail } from 'react-icons/md'
import { FcGoogle } from 'react-icons/fc'

const SignUp = () => {
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')
    const agreed = formData.get('agree')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (!agreed) {
      setError('Please agree to Terms and Privacy Policy.')
      return
    }

    setError('')
    // TODO: connect this submit to your backend/API.
  }

  return (
    <div className="signin-container">
        <div className="top-bar">
            <span>Already have an account?</span>
            <button type="button" className="signup-btn">Sign In</button>
        </div>
        <h1>Sign Up</h1>
        <div className="SignUp-Buttons">
            <button className="signup-email-btn">
              <MdEmail />
              <span>Sign In with Email</span>
            </button>
            <button className="signup-google-btn">
              <FcGoogle />
              <span>Sign In with Google</span>
            </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="SignUp-Form">
              <input type="text" name="fullName" placeholder="Full Name" required />
              <input type="email" name="email" placeholder="Email Address" required />
              <input type="text" name="username" placeholder="Username" required />
              <input type="password" name="password" placeholder="Password" required />
              <input type="password" name="confirmPassword" placeholder="Confirm Password" required />
          </div>
          <button type="submit" className="submit-btn">Create Account</button>
          <div className="agreement-checklist">
              <label>
                  <input type="checkbox" name="agree" />
                  <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
              </label>
          </div>
          {error && <p className="signup-error">{error}</p>}
        </form>
    </div>
  );
};

export default SignUp;