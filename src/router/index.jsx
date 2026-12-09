import { createBrowserRouter } from 'react-router';
import RootLayout from '../components/RootLayout/RootLayout.jsx';
import About from '../pages/About/About.jsx';
import Contacts from '../pages/Contacts/Contacts.jsx';
import Home from '../pages/Home/Home.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contacts',
        element: <Contacts />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
