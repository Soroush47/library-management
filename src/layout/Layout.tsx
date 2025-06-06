import Footer from "./Footer";
import Header from "./Header";

function Layout({ children }) {
    return (
        <div className="flex flex-col justify-between min-h-screen">
            <div>
                <Header />
                {children}
            </div>
            <Footer />
        </div>
    );
}

export default Layout;
