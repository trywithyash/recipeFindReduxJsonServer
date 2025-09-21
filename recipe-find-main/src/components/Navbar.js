import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "../redux/userSlice";

function Navbar() {
  const { isLoggedIn, username } = useSelector((state) => state.user); 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      
      <Link to="/" className="navbar-brand">
        🍽️ Recipe Manager
      </Link>
      <div className="d-flex align-items-center">

        {isLoggedIn ? (
          <>

            <span className="text-light me-3 ">
              Logged in as: <strong> {username}</strong>
              
            </span>
            <button className="btn btn-outline-light" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <span className="text-light">Welcome :-)</span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;