import { createBrowserRouter } from 'react-router';
import RootsLayout from '../layouts/RootsLayout';
import Home from '../pages/Home';
import AllRecipe from '../pages/AllRecipe';
import AddRecipe from '../pages/AddRecipe';
import MyRecipe from '../pages/MyRecipe';
import MyRecipeLayout from '../layouts/MyRecipeLayout';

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
    ],
  },
  {
    path: 'my-recipe',
    Component: MyRecipeLayout,
    children: [
      {
        index: true,
        Component: MyRecipe,
      },
    ],
  },
]);
