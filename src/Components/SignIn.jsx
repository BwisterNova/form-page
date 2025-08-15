import React, { useState } from "react";
import style from "../Components/signup.module.css";
import { Link } from "react-router-dom";
import { FiFacebook, FiLock, FiMail } from "react-icons/fi";
import { GrGooglePlus } from "react-icons/gr";
import { FiTwitter } from "react-icons/fi";
import axios from "axios"; // Ensure axios is imported
import { AiOutlineEye } from "react-icons/ai";

export default function SignIn() {
  const [usernameOrEmail, setusernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [show, setShow] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    const loginData = {
      usernameOrEmail,
      password,
    };

    try {
      const response = await axios.post(
        "https://bmp-node.onrender.com/auth/login",
        loginData
      );
      console.log("Login Successful:", response.data);
      // Handle success, such as storing the token or redirecting
    } catch (error) {
      setErrorMessage("Invalid username or password");
      console.error("Login Error:", error);
    }
  }

  return (
    <div>
      <div className={style.container}>
        <form action="#" onSubmit={handleLogin}>
          <h1>Welcome back!</h1>
          <p>Pick up from where you left off</p>
          <div className={style.inputIcons}>
            <i className={style.theIcon}>
              <FiMail />
            </i>
            <input
              type="email"
              placeholder="Email"
              required
              value={usernameOrEmail}
              onChange={(e) => setusernameOrEmail(e.target.value)}
            />
            <br />{" "}
            <i className={style.theIcon}>
              <FiLock />
            </i>
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br />
          </div>
          <a href="#" className={style.forgotten}>
            Forgotten Password?
          </a>
          <br />
          {errorMessage && <p>{errorMessage}</p>}
          <button className={style.zoomUp} type="submit">
            Login
          </button>

          <p>or connect using</p>
          <div className={style.icon}>
            <FiFacebook className={style.icon1} />
            <GrGooglePlus className={style.icon2} />
            <FiTwitter className={style.icon3} />
          </div>

          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
