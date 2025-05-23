import React, { useEffect, useState } from 'react';
import RecipeData from '../components/RecipeData';

const AllRecipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('https://recipe-book-server-steel.vercel.app/recipes')
      .then(res => res.json())
      .then(data => setRecipes(data));
  }, []);

  const filtered =
    filter === 'All' ? recipes : recipes.filter(r => r.cuisineType === filter);
  return (
    <div>
      <div className="p-5">
        <div className="flex gap-3 mb-5">
          {['All', 'Indian', 'Italian', 'Chinese'].map(cuisine => (
            <button
              key={cuisine}
              onClick={() => setFilter(cuisine)}
              className={`px-4 py-1 rounded-full border border-gray-300 dark:border-gray-700 dark:text-white ${
                filter === cuisine
                  ? 'bg-gray-400 text-white'
                  : 'bg-white text-black dark:bg-gray-700'
              }`}
            >
              {cuisine}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(recipe => (
            <RecipeData key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllRecipe;
