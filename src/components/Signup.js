import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { setUser } from '../store/authSlice';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignup = () => {
    const emailLower = email.toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    
    if (!emailRegex.test(emailLower)) {
      alert(' Invalid email format');
      return;
    }

    if (!password || password.length < 6) {
      alert(' Password must be at least 6 characters');
      return;
    }

    
    const existingUsers = Object.keys(localStorage)
      .filter(key => key.startsWith('user_'))
      .map(key => {
        try {
          return JSON.parse(localStorage.getItem(key));
        } catch {
          return null;
        }
      });

    const exists = existingUsers.some(
      u => u && u.email === emailLower
    );

    if (exists) {
      alert(' Account already exists! Please login.');
      navigate('/login');
      return;
    }

    
    const userId = `user_${Date.now()}_${Math.random().toString(36).slice(2)}`;

    const userData = {
      id: userId,
      email: emailLower,
      password
    };

    
    localStorage.setItem(userId, JSON.stringify(userData));

    
    setEmail('');
    setPassword('');

    alert(' Account created');
    navigate('/login');
  };

  return (
    <div className="vh-10 d-flex align-items-center justify-content-center p-3" style={{overflow: 'hidden'}}>
      <div className="card shadow" style={{maxWidth: '380px', width: '100%'}}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <span className="display-1 text-primary"></span>
            <h3 className="h4 fw-bold mb-2">Sign Up</h3>
            <p className="text-muted small mb-0">Track daily water intake</p>
          </div>

          <div className="mb-3">
            <input 
              type="email"
              className="form-control form-control-sm"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <input 
              type="password"
              className="form-control form-control-sm"
              placeholder="Password (6+ chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            className="btn btn-primary w-100 py-2 fw-bold btn-sm"
            onClick={handleSignup}
          >
            Create Account
          </button>

          <div className="text-center mt-3">
            <p className="mb-0 text-muted small">
              Have account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;