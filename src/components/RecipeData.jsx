import React from 'react';
import { SlLike } from 'react-icons/sl';
import { TbListDetails } from 'react-icons/tb';
import { Link } from 'react-router';

const RecipeData = ({ recipe }) => {
  const { photo, name, _id, ingredients } = recipe;
  return (
    <>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img
            src={photo}
            alt="Shoes"
            className="h-44 w-[1232px] object-cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p>{ingredients}</p>
          <div className="flex items-center justify-end space-x-6 ">
            {/* <div className="">
              <SlLike size={20} />
            </div> */}
            <Link
              to={`recipe/${_id}`}
              className="flex items-center gap-1 border border-gray-300 px-2 py-0.5 rounded-2xl font-medium bg-gray-100"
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
