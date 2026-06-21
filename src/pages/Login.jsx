import { useState } from "react";
import { toast } from "react-toastify";

import {
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "../assets/styles/login.css";
import "../assets/styles/animated-gradient.css";

function Login() {

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const dummyUser = {

    email: "admin@carmods.com",

    password: "123456"

  };

  // handle input
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // submit
  const handleSubmit = (e) => {

    e.preventDefault();


    if (

      !formData.email ||
      !formData.password

    ) {


      toast.error(" Please fill all fields");


      return;

    }



    // dummy authentication check

    if (

      formData.email === dummyUser.email &&

      formData.password === dummyUser.password

    ) {


      localStorage.setItem(
        "isLoggedIn",
        "true"
      );



      localStorage.setItem(

        "user",

        JSON.stringify({

          name: "Admin User",

          email: dummyUser.email,

          phone: "+91 98765 43210"

        })

      );



      toast.success(
        "Login Successful"
      );



      window.location.href = "/profile";


    }

    else {


      toast.error(
        "Invalid email or password"
      );


    }


  };



  return (

    <div className="login-page gradient-bg">

      <div className="container">

        <div className="login-card mx-auto">

          {/* title */}
          <h1>
            Welcome Back
          </h1>

          <p className="login-subtitle">
            Login to continue your customization journey
          </p>

          {/* form */}
          <form
            onSubmit={handleSubmit}
          >

            {/* email */}
            <div className="mb-4">

              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

            </div>

            {/* password */}
            <div className="mb-4">

              <label className="form-label">
                Password
              </label>

              <div className="password-wrapper">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  className="form-control"
                  placeholder="Enter your password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />

                {/* toggle */}
                <span
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >

                  {
                    showPassword
                      ? <FaEyeSlash />
                      : <FaEye />
                  }

                </span>

              </div>

            </div>

            {/* button */}
            <button className="btn btn-warning w-100 py-2">

              Login

            </button>

          </form>

          {/* register */}
          <p className="register-text">

            Don’t have an account?

            <Link to="/register">
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;