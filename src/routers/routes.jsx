import { createBrowserRouter } from 'react-router';
import RootsLayout from '../layouts/RootsLayout';
import Home from '../pages/Home';
import AllRecipe from '../pages/AllRecipe';
import AddRecipe from '../pages/AddRecipe';
import MyRecipe from '../pages/MyRecipe';
import AuthLayout from '../layouts/AuthLayout';
import LogIn from '../pages/LogIn';
import Register from '../pages/Register';
import PrivateRoute from '../providers/PrivateRoute';
import ErrorPage from '../components/errorPage/ErrorPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootsLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'all-recipe',
        Component: AllRecipe,
      },
      {
        path: 'add-recipe',
        element: (
          <PrivateRoute>
            <AddRecipe />
          </PrivateRoute>
        ),
      },
      {
        path: 'my-recipe',
        element: (
          <PrivateRoute>
            <MyRecipe />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: 'authentication',
    Component: AuthLayout,
    children: [
      {
        path: '/authentication/login',
        Component: LogIn,
      },
      {
        path: '/authentication/register',
        Component: Register,
      },
    ],
  },
]);
