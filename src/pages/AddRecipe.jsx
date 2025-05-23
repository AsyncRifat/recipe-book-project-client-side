import React, { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../providers/AuthContext';

const AddRecipe = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const { user } = useContext(AuthContext);

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'];

  const handleCheckboxChange = category => {
    if (selectedCategory === category) {
      setSelectedCategory('');
    } else {
      setSelectedCategory(category);
    }
  };

  const handleAddCoffee = e => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const newRecipe = Object.fromEntries(formData.entries());
    newRecipe.category = selectedCategory;
    newRecipe.likeCount = Number(newRecipe.likeCount);
    newRecipe.createdBy = user?.email;

    //  send recipe data to the db
    fetch('https://recipe-book-server-steel.vercel.app/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newRecipe),
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Your Recipe has been saved',
            showConfirmButton: false,
            timer: 1500,
            width: '400px',
          });
        }
        form.reset();
        // console.log('After adding to db:', data);
      });
  };

  return (
    <div className="px-2 md:px-24 py-3 md:py-2 bg-gray-50 dark:bg-gray-800 my-5 rounded-sm">
      <div className="md:p-12 text-center space-y-2">
        <h1 className="text-6xl rancho dark:text-gray-50">Add New Recipe</h1>
        <form onSubmit={handleAddCoffee}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
            <fieldset className="fieldset rounded-box p-2">
              <label className="label dark:text-gray-50">Title</label>
              <input
                type="text"
                name="name"
                className="input w-full dark:bg-gray-600"
                placeholder="Enter Title"
                required
              />
            </fieldset>
            <fieldset className="fieldset rounded-box p-2">
              <label className="label dark:text-gray-50">Cuisine Type</label>
              <select
                id="cuisineType"
                name="cuisineType"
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
              <label className="label dark:text-gray-50">Category</label>
              <div className="grid md:grid-cols-2 gap-2 pl-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={() => handleCheckboxChange(category)}
                      className="accent-green-600"
                    />
                    <span>{category}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex gap-x-7 p-2">
              <fieldset className="fieldset rounded-box w-full">
                <label className="label dark:text-gray-50">
                  Preparation Time (in minutes)
                </label>
                <input
                  type="number"
                  name="preparationTime"
                  className="input w-full dark:bg-gray-600"
                  placeholder="Enter time in minutes"
                  min="1"
                  required
                />
              </fieldset>
              <fieldset className="fieldset rounded-box w-1/4">
                <label className="label dark:text-gray-50">Like Count</label>
                <input
                  type="number"
                  name="likeCount"
                  defaultValue={0}
                  className="input w-full dark:bg-gray-600"
                />
              </fieldset>
            </div>

            <fieldset className="fieldset rounded-box p-2">
              <label className="label dark:text-gray-50">Ingredients</label>
              <textarea
                name="ingredients"
                className="textarea w-full dark:bg-gray-600"
                rows="3"
                placeholder="Enter ingredients "
                required
              ></textarea>
            </fieldset>
            <fieldset className="fieldset rounded-box p-2">
              <label className="label dark:text-gray-50">Instructions</label>
              <textarea
                name="instructions"
                className="textarea w-full dark:bg-gray-600"
                rows="3"
                placeholder="Enter ingredients "
                required
              ></textarea>
            </fieldset>
          </div>
          <div>
            <fieldset className="fieldset rounded-box mb-4 px-2">
              <label className="label dark:text-gray-50">Photo</label>
              <input
                type="text"
                name="photo"
                className="input w-full dark:bg-gray-600"
                placeholder="Enter photo URL"
                required
              />
            </fieldset>
          </div>
          <div className="px-2">
            <button
              type="submit"
              className="btn w-full rancho text-[#331A15] bg-green-400 dark:bg-cyan-600  text-2xl"
            >
              Add Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
