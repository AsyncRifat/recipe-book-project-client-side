import React, { useContext, useState } from 'react';
import { BiLike } from 'react-icons/bi';
import { Link, useLoaderData, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthContext';

const RecipeDetails = () => {
  const { user } = useContext(AuthContext);
  const recipeDetails = useLoaderData();
  const navigate = useNavigate();
  const {
    photo,
    name,
    cuisineType,
    preparationTime,
    ingredients,
    instructions,
    category,
    likeCount,
    createdBy,
  } = recipeDetails;

  const [likes, setLikes] = useState(likeCount || 0);

  const handleLike = () => {
    setLikes(prev => prev + 1);
  };
  return (
    <>
      <h1 className="text-center text-3xl font-semibold rancho text-amber-900 dark:text-gray-50 mt-5 ">
        Recipe Details
      </h1>
      <div className="w-full md:max-w-2xl lg:max-w-4xl md:p-4 bg-gray-50 dark:bg-gray-800  dark:text-gray-50 mx-auto my-3 rounded-md">
        <h2 className="text-center font-bold mb-5">
          <span className="bg-gray-300 dark:text-gray-950 px-2 py-0 rounded-2xl">{likes}</span>{' '}
          people interested in this recipe
        </h2>
        <div className="space-y-4">
          <div className="md:flex md:gap-x-5 md:space-y-2">
            <img
              src={photo}
              alt=""
              className="block object-cover object-center w-full rounded-md h-72 dark:bg-gray-500"
            />

            <div className="lg:w-lg space-y-4">
              <div>
                <h2 className="text-ls font-medium">Cuisine Type</h2>
                <p className="leading-snug text-gray-600 dark:text-gray-200 text-sm">
                  {cuisineType}
                </p>
              </div>
              <div>
                <h2 className="text-ls font-medium">Category</h2>
                <p className="leading-snug text-gray-600 dark:text-gray-200 text-sm">
                  {category}
                </p>
              </div>
              <div>
                <h2 className="text-ls font-medium">Time for preparation</h2>
                <p className="leading-snug text-gray-600 dark:text-gray-200 text-sm">
                  {preparationTime} <span className="font-medium">Minutes</span>
                </p>
              </div>
              <div className="space-y-3 mt-10">
                <h2 className="text-ls font-medium">Do You Like This Food?</h2>
                {user?.email !== createdBy ? (
                  <div>
                    <div className="flex gap-4">
                      <button onClick={handleLike}>
                        <BiLike size={19} />
                      </button>
                      <p className="leading-snug text-gray-600 dark:text-gray-200 ">
                        {likes}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 dark:text-gray-200 italic">
                    You can't like your own recipe
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="space-y-2 pl-0.5">
            <h3 className="text-xl font-semibold text-amber-900 dark:text-gray-50">
              {name}
            </h3>
            <div className="mb-3">
              <h2 className="text-ls font-medium">Ingredients</h2>
              <p className="leading-snug text-gray-600 dark:text-gray-200 text-sm">
                {ingredients}
              </p>
            </div>
            <div>
              <h2 className="text-ls font-medium">Instructions</h2>
              <p className="leading-snug text-gray-600 dark:text-gray-200 text-sm">
                {instructions}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3 text-end">
          <button
            className="bg-amber-500 px-4 py-1 rounded-2xl cursor-pointer"
            onClick={() => navigate('/')}
          >
            See All Recipes
          </button>
        </div>
      </div>
    </>
  );
};

export default RecipeDetails;
