import { useState } from "react";
import Login from "./LoginDashboard";
import Registration from "./Registration";
import "../../style/ClassForm.css";

const ClassForm = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-wrapper">
      <div className={`auth-container ${!isLogin ? "right-panel-active" : ""}`}>

        {/* LOGIN COMPONENT */}
        <div className="form-container login-container">
          <Login />
        </div>

        {/* REGISTER COMPONENT */}
        <div className="form-container register-container">
          <Registration />
        </div>

        {/* OVERLAY PANEL */}
        <div className="overlay-container">
          <div className="overlay">

            <div className="overlay-panel overlay-left">
              <h2>Hello Friend 👋</h2>
              <p>Already have an account?</p>
              <button
                className="ghost-btn"
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
            </div>

            <div className="overlay-panel overlay-right">
              <h2>New Here? 🚀</h2>
              <p>Create your account to get started</p>
              <button
                className="ghost-btn"
                onClick={() => setIsLogin(false)}
              >
                Register
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ClassForm;