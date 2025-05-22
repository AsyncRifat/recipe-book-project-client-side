import React from 'react';
import { useLoaderData } from 'react-router';
import RecipeData from '../components/RecipeData';

const AllRecipe = () => {
  const initialData = useLoaderData();
  // console.log(initialData);
  return (
    <div>
      <p>All Recipe : {initialData.length}</p>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-5 mx-auto my-5'>
        {initialData.map(recipe => (
          <RecipeData key={recipe._id} recipe={recipe}></RecipeData>
        ))}
      </div>
    </div>
  );
};

export default AllRecipe;
