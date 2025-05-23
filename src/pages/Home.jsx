import React, { useContext } from 'react';
import BannerImg from '../assets/banner.svg';
import { useLoaderData, useNavigate } from 'react-router';
import { CiLocationArrow1 } from 'react-icons/ci';
import { FaFire, FaHeart } from 'react-icons/fa';
import { GrMandriva } from 'react-icons/gr';
import { PiChefHatFill } from 'react-icons/pi';
import { AuthContext } from '../providers/AuthContext';
import { Fade, Slide } from 'react-awesome-reveal';

const Home = () => {
  const navigate = useNavigate();
  const sixData = useLoaderData();
  const { user } = useContext(AuthContext);

  return (
    <>
      <div
        className="rounded-4xl mt-5"
        style={{
          backgroundImage: `url(${BannerImg})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          width: '100%',
          height: '450px',
        }}
      >
        <div className=" space-y-3 py-32 px-2 md:py-20 pl-7 md:pl-20">
          <Slide>
            <h1 className="text-3xl md:text-5xl lg:text-5xl text-gray-300 ">
              Discover & Share <br /> Your Favorite Recipes
            </h1>
          </Slide>

          <div>
            {user ? (
              <p className="md:text-2xl lg:text-2xl md:font-bold lg:font-bold text-amber-500 mt-7 ">
                Enjoy Our WebSite
              </p>
            ) : (
              <button
                onClick={() => navigate('/authentication/register')}
                className="flex items-center gap-x-2 px-5 py-3 bg-amber-600 rounded-xl mt-7 cursor-pointer hover:bg-green-500 font-semibold  text-white hover:text-black  shadow-md transition-all duration-300 ease-in-out hover:scale-125 hover:shadow-xl "
              >
                Please Register <CiLocationArrow1 size={24} />
              </button>
            )}
          </div>
          <div className=" text-white font-medium text-xl mt-10">
            <Fade delay={1e3} cascade damping={1e-1}>
              Tasty. Social. Interactive.
            </Fade>
          </div>
        </div>
      </div>

      {/* Top Recipes */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6 mt-4">
          <h2 className="flex gap-x-1.5 text-3xl font-semibold">
            <FaFire className="text-yellow-500" /> Top Recipes
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sixData.map(recipe => (
            <div
              key={recipe._id}
              className=" p-4 rounded-lg shadow-md hover:shadow-xl transition dark:bg-gray-800"
            >
              <img
                src={recipe.photo}
                alt={recipe.name}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold ">{recipe.name}</h3>
              <p className="text-sm text-gray-600 mb-1 dark:text-gray-50">
                Cuisine: {recipe.cuisineType}
              </p>
              <p className="flex gap-x-1.5 text-sm text-gray-600 mb-2 dark:text-gray-50">
                <FaHeart size={19} className=" text-red-400  " />{' '}
                {recipe.likeCount} Likes
              </p>

              <button
                onClick={() => navigate(`/recipe/${recipe._id}`)}
                className="text-sm dark:text-white   hover:bg-orange-600 border border-gray-300 dark:border-gray-700 px-2 py-0.5 rounded-2xl font-medium bg-gray-200 text-gray-900 dark:bg-gray-700"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-x-2 px-5 py-3 bg-amber-600 rounded-xl mt-7 cursor-pointer hover:bg-gray-400 hover:shadow-xl hover:scale-105 transition duration-300 ease-in-out"
        >
          See All Recipes <CiLocationArrow1 />
        </button>
      </section>

      <section className="mb-12">
        <h2 className="flex items-center gap-x-2 text-3xl font-semibold mb-4">
          <PiChefHatFill className="text-yellow-500" /> About Us
        </h2>
        <p className="text-gray-700 leading-relaxed dark:text-gray-50">
          Recipe Book is a vibrant community of food lovers sharing their
          favorite dishes from around the world. Whether you're looking for
          quick weeknight dinners or gourmet meals, you'll find it all here.
        </p>
      </section>
      <section className="mb-12">
        <h2 className="flex items-center gap-x-2 text-3xl font-semibold mb-4">
          <GrMandriva className="text-yellow-500" /> Why Choose Recipe Book?
        </h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 dark:text-gray-50">
          <li>Curated collection of recipes from real users</li>
          <li>Easy to use and responsive interface</li>
          <li>Save favorites and create your own recipe list</li>
          <li>Discover trending recipes from around the globe</li>
        </ul>
      </section>
    </>
  );
};

export default Home;
