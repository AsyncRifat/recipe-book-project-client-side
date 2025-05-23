import React, { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const UpdatedRecipe = () => {
  const recipeUpdate = useLoaderData();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('');
  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'];

  const handleCheckboxChange = category => {
    if (selectedCategory === category) {
      setSelectedCategory('');
    } else {
      setSelectedCategory(category);
    }
  };

  const {
    _id,
    name,
    preparationTime,
    ingredients,
    instructions,
    photo,
    cuisineType,
    likeCount,
    // category,
  } = recipeUpdate;

  const handleUpdateRecipe = e => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const UpdatedRecipe = Object.fromEntries(formData.entries());
    UpdatedRecipe.category = selectedCategory;
    UpdatedRecipe.likeCount = Number(UpdatedRecipe.likeCount);

    console.log(UpdatedRecipe);
    // send Updated Coffee data to the db
    fetch(`http://localhost:8800/recipes/${_id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(UpdatedRecipe),
    })
      .then(res => res.json())
      .then(data => {
        if (data.modifiedCount) {
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Your Recipe updated successfully',
            showConfirmButton: false,
            timer: 1000,
          });
          navigate('/my-recipe');
          console.log('after update data', data);
        }
      });
  };
  return (
    <>
      <div className="px-2 md:px-24 py-3 md:py-7 bg-gray-50 dark:bg-gray-800 my-10 rounded-sm">
        <div className="md:p-12 text-center space-y-2">
          <h1 className="text-6xl rancho">Updated Recipe</h1>
          <form onSubmit={handleUpdateRecipe}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
              <fieldset className="fieldset rounded-box p-2">
                <label className="label">Title</label>
                <input
                  type="text"
                  name="name"
                  className="input w-full dark:bg-gray-600"
                  placeholder="Enter Title"
                  defaultValue={name}
                  required
                />
              </fieldset>
              <fieldset className="fieldset rounded-box p-2">
                <label className="label">Cuisine Type</label>
                <select
                  id="cuisineType"
                  name="cuisineType"
                  defaultValue={cuisineType}
                  className="w-full border border-gray-300 bg-white rounded-md px-2 py-3 focus:outline-none focus:ring focus:border-gray-300 dark:bg-gray-600"
                  required
                >
                  <option value="">Select a cuisine</option>
                  <option value="Italian">Italian</option>
                  <option value="Mexican">Mexican</option>
                  <option value="Indian">Indian</option>
                  <option value="Chinese">Chinese</option>
                  <option value="Others">Others</option>
                </select>
              </fieldset>

              <fieldset className="fieldset rounded-box p-2">
                <label className="label">Category</label>
                <div className="grid md:grid-cols-2 gap-2 pl-2">
                  {categories.map(category => (
                    <label
                      key={category}
                      className="flex items-center space-x-2"
                    >
                      <input
                        type="checkbox"
                        value={category}
                        defaultValue={category}
                        checked={selectedCategory === category}
                        onChange={() => handleCheckboxChange(category)}
                        className="accent-green-600"
                        defaultChecked={recipeUpdate.category?.includes(
                          category
                        )}
                      />
                      <span>{category}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex gap-x-7 p-2">
                <fieldset className="fieldset rounded-box w-full">
                  <label className="label">Preparation Time (in minutes)</label>
                  <input
                    type="number"
                    name="preparationTime"
                    className="input w-full dark:bg-gray-600"
                    placeholder="Enter time in minutes"
                    defaultValue={preparationTime}
                    min="1"
                    required
                  />
                </fieldset>
                <fieldset className="fieldset rounded-box w-1/4">
                  <label className="label">Like Count</label>
                  <input
                    type="number"
                    name="likeCount"
                    defaultValue={likeCount}
                    className="input w-full dark:bg-gray-600"
                  />
                </fieldset>
              </div>

              <fieldset className="fieldset rounded-box p-2">
                <label className="label">Ingredients</label>
                <textarea
                  name="ingredients"
                  className="textarea w-full dark:bg-gray-600"
                  rows="3"
                  defaultValue={ingredients}
                  placeholder="Enter ingredients "
                  required
                ></textarea>
              </fieldset>
              <fieldset className="fieldset rounded-box p-2">
                <label className="label">Instructions</label>
                <textarea
                  name="instructions"
                  className="textarea w-full dark:bg-gray-600"
                  rows="3"
                  defaultValue={instructions}
                  placeholder="Enter ingredients "
                  required
                ></textarea>
              </fieldset>
            </div>
            <div>
              <fieldset className="fieldset rounded-box mb-4 px-2">
                <label className="label">Photo</label>
                <input
                  type="text"
                  name="photo"
                  className="input w-full dark:bg-gray-600"
                  placeholder="Enter photo URL"
                  defaultValue={photo}
                  required
                />
              </fieldset>
            </div>
            <div className="px-2">
              <button
                type="submit"
                className="btn w-full rancho text-[#331A15] bg-green-400 dark:bg-cyan-600 text-2xl"
              >
                Updated
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default UpdatedRecipe;
