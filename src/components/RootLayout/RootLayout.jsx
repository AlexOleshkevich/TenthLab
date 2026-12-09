import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Footer from '../Footer/Footer.jsx';
import Header from '../Header/Header.jsx';
import Main from '../ui/Main.jsx';

export default function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </div>
  );
}
