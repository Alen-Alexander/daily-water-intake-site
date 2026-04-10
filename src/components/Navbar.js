import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { removeUser } from '../store/authSlice';

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.user);
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    dispatch(removeUser());
    localStorage.removeItem("token"); 
    navigate('/login'); 
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container-fluid">
        <NavLink className="navbar-brand fw-bold" to="/"> Water Tracker</NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            {user || token ? (
              <>
                <li className="nav-item">
                  <NavLink to="/add" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Add Intake
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/list" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    View List
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/compare" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Compare Dates
                  </NavLink>
                </li>

                
                {user && (
                  <li className="nav-item">
                    <span className="nav-link text-muted small">
                      {user.email}
                    </span>
                  </li>
                )}

                <li className="nav-item">
                  <button 
                    className="btn btn-link nav-link text-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink to="/signup" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Sign Up
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Login
                  </NavLink>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;