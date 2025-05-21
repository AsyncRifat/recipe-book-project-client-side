import { createBrowserRouter } from 'react-router';
import RootsLayout from '../layouts/RootsLayout';
import Home from '../pages/Home';
import AllRecipe from '../pages/AllRecipe';
import AddRecipe from '../pages/AddRecipe';
import MyRecipe from '../pages/MyRecipe';
import AuthLayout from '../layouts/AuthLayout';
import LogIn from '../pages/LogIn';
import Register from '../pages/Register';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootsLayout,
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
        Component: AddRecipe,
      },
      {
        path: 'my-recipe',
        Component: MyRecipe,
      },
    ],
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: LogIn,
      },
      {
        path: 'register',
        Component: Register,
      },
    ],
  },
]);
