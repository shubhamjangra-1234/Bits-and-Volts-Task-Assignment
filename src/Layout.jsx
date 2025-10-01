import { Outlet } from "react-router-dom";
import Navbar from "./assets/Components/ui/Navbar";
import Footer from "./assets/Components/ui/Footer";
const Layout = () => (
    <>
        <Navbar />
        <main >
            <Outlet />
        </main>
        <Footer />
    </>
);

export default Layout;