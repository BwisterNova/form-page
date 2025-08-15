import "./signIn.css";
export default function SignIn() {
  return (
    <div>
      <h2>!.......................................!</h2>

      <div className="container" id="container">
        <div className="form-container sign-up-container">
          <form action="#">
            <h1>Create account</h1>
            <div className="social container">
              <a href="#" className="social">
                <i className="facebook icon"></i>
              </a>
              <a href="#" className="social">
                <i className="instagram icon"></i>
              </a>
              <a href="#" className="social">
                <i className="linkdin icon"></i>
              </a>
            </div>
            <span>or Sign up with your email</span>
            <input type="text" name="email" id="" placeholder="email" />
            <input
              type="password"
              name="password"
              id=""
              placeholder="password"
            />
            <button>Sign Up</button>
          </form>
        </div>
        <div className="form-container sign-in-container">
          <form action="#">
            <h1>Sign in</h1>
            <div className="social container">
              <a href="#" className="social">
                <i className="facebook icon"></i>
              </a>
              <a href="#" className="social">
                <i className="instagram icon"></i>
              </a>
              <a href="#" className="social">
                <i className="linkdin icon"></i>
              </a>
            </div>
            <span>or use your account</span>
            <input type="text" name="email" id="" placeholder="email" />
            <input
              type="password"
              name="password"
              id=""
              placeholder="password"
            />
            <button>Sign In</button>
          </form>
        </div>
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back</h1>
              <p>To keep you connected with us please Login</p>
              <button className="ghost" id="SignIn">
                {" "}
                Sign In{" "}
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello friend</h1>
              <p>Enter your personal details and start with us</p>
              <button className="ghost" id="SignUp">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
