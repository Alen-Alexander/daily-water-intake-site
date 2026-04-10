import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { setUser } from '../store/authSlice';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate('/add');
    }
  }, [navigate]);

  const handleLogin = () => {
    const emailLower = email.toLowerCase();

    if (!email || !password) {
      alert(" Enter email and password");
      return;
    }

    
    const users = Object.keys(localStorage)
      .filter(key => key.startsWith('user_'))
      .map(key => {
        try {
          return JSON.parse(localStorage.getItem(key));
        } catch {
          return null;
        }
      });

    const foundUser = users.find(
      u => u && u.email === emailLower && u.password === password
    );

    if (!foundUser) {
      alert(" Invalid email or password");
      return;
    }

    
    dispatch(setUser({
      id: foundUser.id,
      email: foundUser.email
    }));

   
    localStorage.setItem("token", foundUser.email);

    
    setEmail('');
    setPassword('');

    
    navigate('/add');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4">
          <h3> Login</h3>

          <input 
            className="form-control mb-3" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
          />

          <input 
            type="password"
            className="form-control mb-3" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
          />

          <button 
            className="btn btn-primary w-100" 
            onClick={handleLogin}>
          
            Login
          </button>

          <div className="text-center mt-3">
            <small>
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;