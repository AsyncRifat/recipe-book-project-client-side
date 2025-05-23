import React from 'react';
import { SlLike } from 'react-icons/sl';
import { TbListDetails } from 'react-icons/tb';
import { Link } from 'react-router';

const RecipeData = ({ recipe }) => {
  const { photo, name, category, _id, ingredients } = recipe;
  return (
    <>
      <div className="card dark:bg-gray-800 bg-base-100 shadow-sm hover:shadow-xl hover:scale-105 transition duration-300 ease-in-out">
        <figure>
          <img
            src={photo}
            alt="Shoes"
            className="h-44 w-[1232px] object-cover"
          />
        </figure>
        <div className="card-body">
          <div className="md:flex md:items-center gap-x-10">
            <h2 className="card-title ">{name}</h2>
            <p className="">{category}</p>
          </div>
          <p>{ingredients}</p>

          <div className="flex items-center justify-end space-x-6 ">
            <Link
              to={`recipe/${_id}`}
              className="flex items-center gap-1 border border-base-300 px-2 py-0.5 rounded-2xl font-medium bg-gray-100 dark:bg-gray-400 dark:text-gray-950"
            >
              <TbListDetails size={20} /> Details
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecipeData;
