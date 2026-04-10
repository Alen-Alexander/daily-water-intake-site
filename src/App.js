import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';

import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import AddIntake from './components/AddIntake';
import IntakeList from './components/IntakeList';
import DateCompare from './components/DateCompare';
import { setUser } from './store/authSlice';


const ProtectedRoute = () => {
  const user = useSelector(state => state.auth.user);
  return user ? <Outlet /> : <Navigate to="/login" />;
};

function App() {
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();

  
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token && !user) {
      dispatch(setUser({
        id: token,
        email: token
      }));
    }
  }, [dispatch, user]);

  return (
    <BrowserRouter>

      
      {user && <Navbar />}

      <div className="container mt-4">
        <Routes>

          
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          
          <Route element={<ProtectedRoute />}>
            <Route path="/add" element={<AddIntake />} />
            <Route path="/list" element={<IntakeList />} />
            <Route path="/compare" element={<DateCompare />} />
          </Route>

          
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;