import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../providers/AuthContext';
import { Link } from 'react-router';
import { TbListDetails } from 'react-icons/tb';
import { BiLike } from 'react-icons/bi';

const MyRecipe = () => {
  const { user } = useContext(AuthContext);
  const [myRecipes, setMyRecipes] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8800/recipes?createdBy=${user?.email}`)
      .then(res => res.json())
      .then(data => setMyRecipes(data));
  }, [user?.email]);
  return (
    <div>
      <p>My Recipe</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto my-5">
        {myRecipes.map(recipe => (
          <div
            className=" max-w-4xl p-4 bg-gray-50 text-gray-800 mx-auto my-3"
            key={recipe._id}
          >
            <div className="space-y-4">
              <div className="flex gap-x-5 space-y-2">
                <img
                  src={recipe.photo}
                  alt=""
                  className="block object-cover object-center w-full rounded-md h-72 dark:bg-gray-500"
                />

                <div className="w-lg space-y-4">
                  <div>
                    <h2 className="text-ls font-medium">Cuisine Type</h2>
                    <p className="leading-snug text-gray-600 text-sm">
                      {recipe.cuisineType}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-ls font-medium">Category</h2>
                    <p className="leading-snug text-gray-600 text-sm">
                      {recipe.category}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-ls font-medium">
                      Time for preparation
                    </h2>
                    <p className="leading-snug text-gray-600 text-sm">
                      {recipe.preparationTime}{' '}
                      <span className="font-medium">Minutes</span>
                    </p>
                  </div>
                  {/* <div className="space-y-3 mt-10">
                    <h2 className="text-ls font-medium">
                      Do You Like This Food?
                    </h2>
                    {user?.email !== recipe.createdBy ? (
                      <div>
                        <div className="flex gap-4">
                          <button onClick={handleLike}>
                            <BiLike size={19} />
                          </button>
                          <p className="leading-snug text-gray-600 ">{likes}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">
                        You can't like your own recipe
                      </p>
                    )}
                  </div> */}
                </div>
              </div>
              <div className="space-y-2 pl-0.5">
                <h3 className="text-xl font-semibold text-amber-900">{name}</h3>
                <div className="mb-3">
                  <h2 className="text-ls font-medium">Ingredients</h2>
                  <p className="leading-snug text-gray-600 text-sm">
                    {recipe.ingredients}
                  </p>
                </div>
                <div>
                  <h2 className="text-ls font-medium">Instructions</h2>
                  <p className="leading-snug text-gray-600 text-sm">
                    {recipe.instructions}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyRecipe;
