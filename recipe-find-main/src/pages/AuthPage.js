import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../redux/userSlice";
import { toast } from "react-toastify";

const USERS_API_URL = "http://localhost:5000/users";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      try {
        const response = await fetch(
          `${USERS_API_URL}?username=${username}&password=${password}`
        );
        const users = await response.json();

        if (users.length > 0) {
          const user = users[0];
          dispatch(login({ role: user.role , username: user.username }));
          navigate(user.role === "admin" ? "/admin" : "/user");
        } else {
          toast.error("Invalid username or password.");
          setUsername("");
          setPassword("");
        }
      } catch (err) {
        setError("Login failed. Please try again.");
      }
    } else {
      try {
        const userExists = await fetch(`${USERS_API_URL}?username=${username}`);
        const existingUsers = await userExists.json();
        if (existingUsers.length > 0) {
          setError("Username already exists. Please choose another.");
          return;
        }

        // Create new user
        const newUser = { username, password, role: "user" };
        await fetch(USERS_API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        });
        //  const data = await response.json();
        //  dispatch(login({ role: data.role }));
        setIsLogin(true);
        setUsername("");
        setPassword("");
        toast.success("User Registered successfully! Please log in");
      } catch (err) {
        toast.error("Registration failed");
        setError("Sign up failed. Please try again.");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="card w-50 mx-auto">
        <div className="card-header text-center">
          <h2>{isLogin ? "Login" : "Sign Up"}</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>
          <p className="mt-3 text-center">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              className="btn btn-link p-0"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Sign up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
