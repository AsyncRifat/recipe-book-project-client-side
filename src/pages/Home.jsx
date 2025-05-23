import React from 'react';
import BannerImg from '../assets/banner.svg';
import { useNavigate } from 'react-router';
import { CiLocationArrow1 } from 'react-icons/ci';

const Home = () => {
  const navigate = useNavigate();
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
        <div className=" space-y-3 py-32 px-2 md:py-20 pl-20">
          <h1 className="text-3xl md:text-5xl lg:text-5xl text-gray-300 ">
            Discover & Share <br /> Your Favorite Recipes
          </h1>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-x-2 px-5 py-3 bg-amber-600 rounded-xl mt-7 cursor-pointer hover:bg-gray-400"
          >
            See All Recipes <CiLocationArrow1 />
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
