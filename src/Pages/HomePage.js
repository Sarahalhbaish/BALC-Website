import '../CSS/HomePage.css';

const HomePage = () => {
    return (
        <div className="home-page">
            <div className="login-container">
                <div className="top-bar">
                    <span>Already have an account?</span>
                    <button className="signup-btn">Sign In</button>
                </div>
                <h1>Create Account</h1>
                <div className="SignUp-Buttons">
                    <button className="signup-email-btn">Sign Up with Email</button>
                    <button className="signup-google-btn">Sign Up with Google</button>
                </div>
                <form className="SignUp-Form">
                    <input type="text" placeholder="Full Name" />
                    <input type="email" placeholder="Email Address" />
                    <input type="password" placeholder="Password" />
                </form>
                <button type="submit" className="submit-btn">Sign Up</button>
                <p>By signing up, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></p>
            </div>
        </div>
    );
};

export default HomePage;