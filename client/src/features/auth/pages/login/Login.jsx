import React, { useContext, useState } from 'react'
import { login } from '../../authApi';
import loginBg from '../../../../assets/login_bg.jpg'
import "./login.css"
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../../../UserContext';
import { toast } from "react-toastify";

function Login() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();
  const { dispatch } = useContext(UserContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await login({ Email, Password });
  
      
      localStorage.setItem("token", response.data.token);

      toast.success("Login Successful 🎉");

      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (err) {
      toast.error("Login Failed ❌");
      console.error("Login failed: ", err);
    }
  };

  return (
    <div className='login_container'>
      <div className="login_image" style={{ backgroundImage: `url(${loginBg})` }}></div>
      <form className='login_form' onSubmit={handleLogin}>
        <input
          type="email"
          value={Email}
          placeholder='email'
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          value={Password}
          placeholder='password'
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
        <a href="/register">Register me</a>
      </form>
    </div>
  )
}

export default Login;
