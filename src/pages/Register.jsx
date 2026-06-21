import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash
} from "react-icons/fa";
import "../assets/styles/register.css";
import "../assets/styles/animated-gradient.css";
import { toast } from "react-toastify";


function Register() {

  const navigate = useNavigate();  

  const [showPassword, setShowPassword] =
    useState(false);


  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);



  const [formData, setFormData] = useState({

    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""

  });



  const handleChange = (e) => {


    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });


  };



  const handleSubmit = (e) => {


    e.preventDefault();



    if (

      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword

    ) {


      toast.error("Please fill all fields");


      return;

    }



    if (
      formData.password !==
      formData.confirmPassword
    ) {


      toast.error("Passwords do not match");


      return;

    }



    console.log(formData);


    toast.success("Account Created Successfully");

    navigate("/login");

  };





  return (


    <div className="register-page gradient-bg">


      <div className="register-card">


        <h1>

          Create Account

        </h1>


        <p className="register-subtitle">

          Join CarMods and start your build

        </p>




        <form onSubmit={handleSubmit}>


          {/* name */}

          <div className="mb-3">


            <label className="form-label">

              Name

            </label>


            <input

              type="text"

              name="name"

              className="form-control"

              placeholder="Enter your name"

              value={formData.name}

              onChange={handleChange}

            />


          </div>





          {/* email */}

          <div className="mb-3">


            <label className="form-label">

              Email

            </label>


            <input

              type="email"

              name="email"

              className="form-control"

              placeholder="Enter email"

              value={formData.email}

              onChange={handleChange}

            />


          </div>





          {/* phone */}

          <div className="mb-3">


            <label className="form-label">

              Phone

            </label>


            <input

              type="text"

              name="phone"

              className="form-control"

              placeholder="Enter phone number"

              value={formData.phone}

              onChange={handleChange}

            />


          </div>





          {/* password */}

          <div className="mb-3">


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

                name="password"

                className="form-control"

                placeholder="Create password"

                value={formData.password}

                onChange={handleChange}

              />



              <span

                className="password-toggle"

                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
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






          {/* confirm password */}

          <div className="mb-4">


            <label className="form-label">

              Confirm Password

            </label>



            <div className="password-wrapper">


              <input

                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }

                name="confirmPassword"

                className="form-control"

                placeholder="Confirm password"

                value={
                  formData.confirmPassword
                }

                onChange={handleChange}

              />



              <span

                className="password-toggle"

                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }

              >


                {
                  showConfirmPassword
                    ? <FaEyeSlash />
                    : <FaEye />
                }


              </span>



            </div>


          </div>






          <button

            className="btn btn-warning w-100 py-2"

          >

            Create Account

          </button>




        </form>





        <p className="login-text">


          Already have an account?


          <Link to="/login">

            Login

          </Link>


        </p>




      </div>


    </div>


  );

}


export default Register;