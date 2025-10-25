import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function Layout() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    let pageTitle = 'My Portfolio';

    if (path === '/') pageTitle = 'home';
    else if (path === '/about') pageTitle = 'about';
    else if (path === '/portfolio') pageTitle = 'portfolio';
    else if (path === '/contact') pageTitle = 'contact';

    document.title = pageTitle;
  }, [location]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;