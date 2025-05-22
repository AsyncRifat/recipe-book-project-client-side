import React from 'react';
import { useLoaderData } from 'react-router';

const RecipeDetails = () => {
  const coffeeDetails = useLoaderData();
  console.log(coffeeDetails);
  return (
    <div>
      <p>{coffeeDetails.name}</p>
    </div>
  );
};

export default RecipeDetails;
