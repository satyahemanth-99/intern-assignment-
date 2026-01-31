import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [credentials, setCredentials] = useState({ firstName: '', lastName: '', username: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('https://intern-assignment-1-r6dh.onrender.com/api/auth/register', credentials);
            setSuccess(true);
            setError('');
        } catch (err) {
            setError('Registration failed');
            setSuccess(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Register</h2>
                {success && (
                    <div className="success-message" style={{
                        backgroundColor: '#d4edda',
                        color: '#155724',
                        padding: '15px',
                        borderRadius: '4px',
                        marginBottom: '20px',
                        border: '1px solid #c3e6cb',
                        textAlign: 'center'
                    }}>
                        <strong>✓ Registration Successful!</strong>
                        <p style={{ margin: '10px 0' }}>Your account has been created successfully.</p>
                        <Link to="/login" className="btn-primary" style={{ marginTop: '10px', display: 'inline-block' }}>
                            Click here to login
                        </Link>
                    </div>
                )}
                {!success && (
                    <>
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={credentials.firstName}
                                    onChange={(e) => setCredentials({ ...credentials, firstName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    value={credentials.lastName}
                                    onChange={(e) => setCredentials({ ...credentials, lastName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={credentials.username}
                                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                    required
                                />
                            </div>
                            {error && <div className="error">{error}</div>}
                            <button type="submit" className="btn-primary">Register</button>
                        </form>
                        <p className="auth-link">
                            Already have an account? <Link to="/login">Login here</Link>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default Register;
