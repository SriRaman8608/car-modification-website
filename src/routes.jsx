import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Portfolio from "./pages/Portfolio";
import Reviews from "./pages/Reviews";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import MyBookings from "./pages/MyBookings";
import ServiceDetails from "./pages/ServiceDetails";
import Contact from "./pages/Contact";
import SearchResults from "./pages/SearchResults";
import NotFound from "./pages/NotFound";
    
const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/services", element: <Services /> },
            { path: "/booking", element: <Booking /> },
            { path: "/portfolio", element: <Portfolio /> },
            { path: "/reviews", element: <Reviews /> },
            { path: "/login", element: <Login /> },
            { path: "/register", element: <Register /> },
            { path: "/profile", element: <Profile /> },
            { path: "/my-bookings", element: <MyBookings /> },
            { path: "/service/:id", element: <ServiceDetails /> },
            { path: "/contact", element: <Contact /> },
            { path: "/search", element: <SearchResults /> },
            { path: "*", element: <NotFound /> }
        ],
    },
]);

export default router;