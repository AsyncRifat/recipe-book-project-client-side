import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../providers/AuthContext';
import { Link } from 'react-router';
import { TbListDetails } from 'react-icons/tb';
import { BiLike } from 'react-icons/bi';
import { MdDeleteSweep } from 'react-icons/md';
import { AiOutlineEdit } from 'react-icons/ai';

const MyRecipe = () => {
  const { user } = useContext(AuthContext);
  const [myRecipes, setMyRecipes] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8800/recipes?createdBy=${user?.email}`)
      .then(res => res.json())
      .then(data => setMyRecipes(data));
  }, [user?.email]);

  const handleDelete = id => {
    console.log(id);
  };
  return (
    <div>
      <p>My Recipe</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto my-5 ">
        {myRecipes.map(recipe => (
          <div
            className=" w-full md:max-w-2xl lg:max-w-4xl p-1 md:p-4 text-gray-800 mx-auto my-3 bg-gray-100 rounded-lg md:bg-gray-50"
            key={recipe._id}
          >
            <div className="space-y-4">
              <div className="md:flex md:gap-x-5 md:space-y-2">
                <img
                  src={recipe.photo}
                  alt=""
                  className="block object-cover object-center w-full rounded-md h-72 dark:bg-gray-500"
                />

                <div className="lg:w-lg space-y-4">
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
                  <div className="mt-3 md:mt-10">
                    <h2 className="text-ls font-medium">Handle Your Recipe</h2>
                    <div className="md:flex space-y-2 md:space-y-0  md:space-x-1 mt-1">
                      <button className="flex items-center border border-gray-300 rounded-2xl px-2 py-0">
                        <MdDeleteSweep size={24} className="text-red-600" />
                        <span className="font-medium">Delete</span>
                      </button>
                      <button
                        onClick={() => handleDelete()}
                        className="flex items-center border border-gray-300 rounded-2xl px-2 py-0"
                      >
                        <AiOutlineEdit size={20} className="text-green-600" />
                        <span className="font-medium">Update</span>
                      </button>
                    </div>
                  </div>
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
