import { createBrowserRouter } from 'react-router';
import App from '../App.tsx';
import Login from '../pages/login';
import LayoutMain from '../layout';
import SubApp from '../pages/subApp';
import Home from '../pages/home';

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        Component: LayoutMain,
        children: [
          {
            index: true,
            Component: Home,
          },
          {
            path: 'react/*',
            Component: SubApp,
          },
        ],
      },
      {
        path: 'login',
        Component: Login,
      },
    ],
  },
]);

export default router;
