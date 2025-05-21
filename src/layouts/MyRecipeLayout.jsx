import React from 'react';
import Header from '../components/Header';
import { Outlet } from 'react-router';

const MyRecipeLayout = () => {
  return (
    <>
      <div className="md:px-4">
        <Header />
      </div>
      <div className="w-11/12 mx-auto">
        <Outlet />
      </div>
    </>
  );
};

export default MyRecipeLayout;
