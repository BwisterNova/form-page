import React, { useState } from "react";
import style from "../Components/signup.module.css";
import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiLock,
  FiMail,
  FiUser,
  FiUserCheck,
} from "react-icons/fi";
import { GrGooglePlus } from "react-icons/gr";
import { FiTwitter } from "react-icons/fi";
import axios from "axios";
import { AiOutlineEye } from "react-icons/ai";

export default function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSignup(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    const signupData = {
      firstName,
      middleName,
      lastName,
      email,
      userName,
      password,
      jobPositionId: "345f0202-abb2-4821-80a3-33aaebce6c09",
      branchId: "032a9621-d791-473d-8039-bcb84746cd4c",
    };

    try {
      const response = await axios.post(
        "https://bmp-node.onrender.com/users/create",
        signupData
      );
      console.log("Signup Successful:", response.data);
      // Handle success (e.g., navigate to the login page or auto-login)
    } catch (error) {
      setErrorMessage("Error signing up, Please check details or internet");
      console.error("Signup Error:", error);
    }
  }

  return (
    <div>
      <div className={style.container}>
        <form action="#" onSubmit={handleSignup}>
          <div className={style.wide}>
            <h1>Let's get started!</h1>
            <p>Create an account to begin</p>
            <div className={style.inputIcons}>
              <i className={style.theIcon}>
                <FiUser />
              </i>
              <input
                type="text"
                onChange={(e) => setFirstName(e.target.value)}
                value={firstName}
                placeholder="First name"
                required
              />
              <br />
              <i className={style.theIcon}>
                <FiUser />
              </i>
              <input
                type="text"
                placeholder="Middle name"
                required
                onChange={(e) => setMiddleName(e.target.value)}
                value={middleName}
              />
              <br />
              <i className={style.theIcon}>
                <FiUser />
              </i>
              <input
                type="text"
                placeholder="Last name"
                required
                onChange={(e) => setLastName(e.target.value)}
                value={lastName}
              />
              <br />
              <i className={style.theIcon}>
                <FiMail />
              </i>
              <input
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder="Email"
                required
              />
              <br />
              <i className={style.theIcon}>
                <FiUserCheck />
              </i>
              <input
                type="text"
                placeholder="Username"
                required
                onChange={(e) => setUserName(e.target.value)}
                value={userName}
              />
              <br />
              <i className={style.theIcon}>
                <FiLock />
              </i>
              <input
                type="password"
                placeholder="Password"
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />

              <br />
              <i className={style.theIcon}>
                <FiLock />
              </i>
              <input
                type="password"
                placeholder="Confirm password"
                required
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
              />
              <br />
            </div>
          </div>
          {errorMessage && <p>{errorMessage}</p>}
          <button className={style.zoomUp} type="submit">
            Create
          </button>

          <p>or connect using</p>
          <div className={style.icon}>
            <FiFacebook className={style.icon1} />
            <GrGooglePlus className={style.icon2} />
            <FiTwitter className={style.icon3} />
          </div>

          <p>
            Already have an account? <Link to="/"> Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
