import { Link } from "react-router-dom";
import { useState } from "react";
import { FaUserCircle, FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import "../assets/styles/navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const [loggedIn, setLoggedIn] = useState(
        localStorage.getItem("isLoggedIn")
    );

    const handleSearch = (e) => {
        e.preventDefault();
        if(!searchTerm.trim())return;
        navigate(`/search?q=${searchTerm}`);
    };


    const logout = () => {


        localStorage.removeItem(
            "isLoggedIn"
        );


        setLoggedIn(false);


        window.location.href = "/login";

    };



    return (

        <nav className="navbar navbar-expand-lg navbar-dark px-4 position-fixed w-100">


            <div className="container-fluid">


                {/* logo */}
                <Link
                    className="navbar-brand"
                    to="/"
                >

                    CarMods

                </Link>




                {/* mobile button */}
                <button

                    className="navbar-toggler custom-toggler"

                    type="button"

                    data-bs-toggle="collapse"

                    data-bs-target="#navbarNav"

                    onClick={() =>
                        setMenuOpen(!menuOpen)
                    }

                >


                    {

                        menuOpen
                            ? <FaTimes />
                            : <FaBars />

                    }


                </button>





                <div

                    className="collapse navbar-collapse"

                    id="navbarNav"

                >



                    {/* search */}

                    <form className="navbar-search mx-auto d-flex"
                        onSubmit={handleSearch} 
                    >


                        <input

                            type="text"

                            className="form-control"

                            placeholder="Search services..."

                            value={searchTerm}

                            onChange={(e)=>
                                setSearchTerm(
                                    e.target.value
                                )
                            }

                        />
                    </form>

                    {/* nav links */}

                    <ul className="navbar-nav ms-auto align-items-center">

                        <li className="nav-item">

                            <Link

                                className="nav-link"

                                to="/"

                            >

                                Home

                            </Link>


                        </li>


                        {/* mega menu */}

                        <li className="nav-item mega-menu-parent">


                            <span className="nav-link">

                                Services ▾

                            </span>



                            <div className="mega-menu">


                                <div className="mega-content">



                                    <div className="mega-column">


                                        <h5>
                                            Customization
                                        </h5>


                                        <Link to="/services">
                                            Car Wrap
                                        </Link>


                                        <Link to="/services">
                                            Alloy Wheels
                                        </Link>


                                        <Link to="/services">
                                            Interior Mods
                                        </Link>


                                        <Link to="/services">
                                            Lighting
                                        </Link>


                                    </div>





                                    <div className="mega-column">


                                        <h5>
                                            Performance
                                        </h5>


                                        <Link to="/services">
                                            Exhaust
                                        </Link>


                                        <Link to="/services">
                                            ECU Tune
                                        </Link>


                                        <Link to="/services">
                                            Suspension
                                        </Link>


                                        <Link to="/services">
                                            Brake Kits
                                        </Link>


                                    </div>



                                </div>


                            </div>



                        </li>






                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/booking"
                            >

                                Booking

                            </Link>

                        </li>





                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/reviews"
                            >

                                Reviews

                            </Link>

                        </li>






                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/portfolio"
                            >

                                Portfolio

                            </Link>

                        </li>







                        {/* LOGIN / PROFILE */}

                        <li className="nav-item">


                            {

                                loggedIn ? (


                                    <div className="profile-menu">

                                        <Link to="/profile">
                                            <FaUserCircle
                                                className="profile-icon"
                                            />
                                        </Link>


                                        <button

                                            className="logout-btn"

                                            onClick={logout}

                                        >


                                            <FaSignOutAlt />


                                            Logout


                                        </button>



                                    </div>


                                )

                                    :

                                    (


                                        <Link

                                            className="nav-link login-icon"

                                            to="/login"

                                        >


                                            <FaUserCircle />


                                            <span>
                                                Login
                                            </span>


                                        </Link>


                                    )


                            }


                        </li>




                    </ul>


                </div>


            </div>


        </nav>

    );

}


export default Navbar;