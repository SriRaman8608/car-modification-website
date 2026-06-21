import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { FaCamera } from "react-icons/fa";

import "../assets/styles/profile.css";
import "../assets/styles/animated-gradient.css";


function Profile() {


  const navigate = useNavigate();



  const [profileImage, setProfileImage] = useState(

    localStorage.getItem("profileImage") || ""

  );



  const user = JSON.parse(

    localStorage.getItem("user")

  );




  const handleImageUpload = (e) => {


    const file = e.target.files[0];


    if (!file) return;



    const reader = new FileReader();



    reader.onload = () => {


      localStorage.setItem(

        "profileImage",

        reader.result

      );


      setProfileImage(

        reader.result

      );


    };



    reader.readAsDataURL(file);


  };





  const logout = () => {


    localStorage.removeItem(
      "isLoggedIn"
    );


    navigate("/login");


  };




  return (


    <div className="profile-page gradient-bg">


      <div className="profile-card">



        {/* profile image */}

        <div className="profile-image-box">


          {

            profileImage

            ?

            (

              <img

                src={profileImage}

                alt="profile"

              />

            )


            :

            (

              <div className="default-avatar">

                👤

              </div>

            )

          }




          <label className="upload-icon">


            <FaCamera />


            <input

              type="file"

              accept="image/*"

              hidden

              onChange={handleImageUpload}

            />


          </label>



        </div>






        <h1>

          My Profile

        </h1>



        <p>

          Welcome back to CarMods

        </p>






        <div className="profile-info">



          <div>

            <span>Name</span>


            <h5>

              {user?.name || "User"}

            </h5>


          </div>





          <div>


            <span>Email</span>


            <h5>

              {user?.email}

            </h5>


          </div>






          <div>


            <span>Phone</span>


            <h5>

              {user?.phone}

            </h5>


          </div>



        </div>





        <button

          className="btn btn-warning w-100 mt-4"

          onClick={() => navigate("/my-bookings")}

        >


          My Bookings


        </button>






        <button

          onClick={logout}

          className="btn btn-outline-danger w-100 mt-3"

        >


          Logout


        </button>




      </div>


    </div>


  );

}



export default Profile;