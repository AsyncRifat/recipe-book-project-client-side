import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../providers/AuthContext';
import { MdDeleteSweep } from 'react-icons/md';
import { AiOutlineEdit } from 'react-icons/ai';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';
import EmptyPage from '../components/empty/EmptyPage';

const MyRecipe = () => {
  const { user } = useContext(AuthContext);
  const [myRecipes, setMyRecipes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      `https://recipe-book-server-steel.vercel.app/recipes?createdBy=${user?.email}`
    )
      .then(res => res.json())
      .then(data => setMyRecipes(data));
  }, [user?.email]);

  if (myRecipes.length < 1) return <EmptyPage />;

  const handleDelete = id => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(result => {
      if (result.isConfirmed) {
        fetch(
          `https://recipe-book-server-steel.vercel.app/recipes/${id}`,
          {
            method: 'DELETE',
          }
        )
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount) {
              Swal.fire({
                title: 'Deleted!',
                text: 'Your Recipe has been deleted.',
                icon: 'success',
              });
              const remainingRecipe = myRecipes.filter(
                recipe => recipe._id !== id
              );
              setMyRecipes(remainingRecipe);
            }
          });
      }
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold text-center mt-4 rancho text-amber-700 dark:text-gray-50 ">
        My Recipe
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto my-5 ">
        {myRecipes.map(recipe => (
          <div
            className=" w-full md:max-w-2xl lg:max-w-4xl p-1 md:p-4 text-gray-800 mx-auto my-3 bg-gray-100 dark:bg-gray-800 rounded-lg md:bg-gray-50"
            key={recipe._id}
          >
            <div className="space-y-4">
              <div className="md:flex md:gap-x-5 md:space-y-2">
                <img
                  src={recipe.photo}
                  alt=""
                  className="block object-cover object-center max-w-[350px] rounded-md h-72 dark:bg-gray-500"
                />

                <div className="lg:w-lg space-y-4">
                  <div>
                    <h2 className="text-ls font-medium dark:text-gray-50">
                      Cuisine Type
                    </h2>
                    <p className="leading-snug text-gray-600 text-sm dark:text-gray-300">
                      {recipe.cuisineType}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-ls font-medium dark:text-gray-50">
                      Category
                    </h2>
                    <p className="leading-snug text-gray-600 text-sm dark:text-gray-300">
                      {recipe.category}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-ls font-medium dark:text-gray-50">
                      Time for preparation
                    </h2>
                    <p className="leading-snug text-gray-600 text-sm dark:text-gray-300">
                      {recipe.preparationTime}{' '}
                      <span className="font-medium">Minutes</span>
                    </p>
                  </div>
                  <div className="mt-3 md:mt-10">
                    <h2 className="text-ls font-medium dark:text-gray-50">
                      Handle Your Recipe
                    </h2>
                    <div className="md:flex space-y-2 md:space-y-0  md:space-x-1 mt-1">
                      <button
                        onClick={() => handleDelete(recipe._id)}
                        className="flex items-center border border-gray-300 rounded-2xl px-2 py-0"
                      >
                        <MdDeleteSweep size={24} className="text-red-600" />
                        <span className="font-medium dark:text-gray-50">
                          Delete
                        </span>
                      </button>
                      <button
                        onClick={() => navigate(`/updatedRecipe/${recipe._id}`)}
                        className="flex items-center border border-gray-300 rounded-2xl px-2 py-0"
                      >
                        <AiOutlineEdit size={20} className="text-green-600" />
                        <span className="font-medium dark:text-gray-50">
                          Update
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-2 pl-0.5">
                <h3 className="text-xl font-semibold text-amber-900 dark:text-gray-50">
                  {recipe.name}
                </h3>
                <div className="mb-3">
                  <h2 className="text-ls font-medium dark:text-gray-50">
                    Ingredients
                  </h2>
                  <p className="leading-snug text-gray-600 text-sm dark:text-gray-300">
                    {recipe.ingredients}
                  </p>
                </div>
                <div>
                  <h2 className="text-ls font-medium dark:text-gray-50">
                    Instructions
                  </h2>
                  <p className="leading-snug text-gray-600 text-sm dark:text-gray-300">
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
