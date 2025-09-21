import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const {isLoggedIn, role} = useSelector(state => state.user);
const dispatch=useDispatch();
  const navigate=useNavigate();


  const handleLogout(){
    dispatch(logout());
    navigate('/');
  }
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">🍽️ Recipe Manager</span>
     if() 
    </nav>
  );
}

export default Navbar;