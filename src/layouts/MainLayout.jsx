import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function MainLayout() {
    return(
        <div className = "site-background">
            <Navbar />
            <Outlet/>
            <Footer />
            <ToastContainer 
                position = "top-right"
                autoClose={3000}
                newsOnTop
                theme="dark"
            />

        </div>
    );
}

export default MainLayout;