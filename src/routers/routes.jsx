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
import Loading from '../components/loading/Loading';
import RecipeDetails from '../components/RecipeDetails';
import UpdatedRecipe from '../components/UpdatedRecipe';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootsLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        HydrateFallback: Loading,
        loader: () =>
          fetch('https://recipe-book-server-steel.vercel.app/recipes'),
        Component: AllRecipe,
      },
      {
        path: 'home',
        HydrateFallback: Loading,
        loader: () =>
          fetch(
            'https://recipe-book-server-steel.vercel.app/recipes?sort=likes&limit=6'
          ),
        Component: Home,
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
      {
        path: 'recipe/:id',
        HydrateFallback: Loading,
        loader: ({ params }) =>
          fetch(
            `https://recipe-book-server-steel.vercel.app/recipes/${params.id}`
          ),
        element: (
          <PrivateRoute>
            <RecipeDetails />
          </PrivateRoute>
        ),
      },
      {
        path: 'updatedRecipe/:id',
        HydrateFallback: Loading,
        loader: ({ params }) =>
          fetch(
            `https://recipe-book-server-steel.vercel.app/recipes/${params.id}`
          ),
        element: (
          <PrivateRoute>
            <UpdatedRecipe />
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
