import '../CSS/Registration.css';
import SignIn from './SignIn';
import SignUp from './SignUp';

const Registration = () => {
    return (
        <div className="registration-page">
            <SignIn />
            <SignUp />
        </div>
    );
};

export default Registration;