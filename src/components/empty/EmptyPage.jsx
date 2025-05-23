import React from 'react';
import { Link } from 'react-router';

const EmptyPage = () => {
  return (
    <div className="py-24 text-center">
      <h1 className="text-3xl font-bold mb-5">
        You haven't added any recipes yet
      </h1>
      <p className="text-gray-400 mb-5">
        Discover recipes that turn everyday meals into extraordinary
        moments—simple, quick, and delicious! <br /> Join our food-loving
        community and explore dishes from around the world, all in one place.
      </p>

      <Link to="/add-recipe">
        <button className="btn py-2 text-center bg-[#0EA106] my-2 rounded-3xl  text-white ">
          Add Your Recipe
        </button>
      </Link>
    </div>
  );
};

export default EmptyPage;