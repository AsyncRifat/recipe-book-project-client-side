import React from 'react';
import Header from '../components/Header';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const RootsLayout = () => {
  return (
    <div>
      <div className="md:px-4">
        <Header />
      </div>
      <div className=" w-11/12 mx-auto min-h-[calc(100vh-265px)]">
        <Outlet />
      </div>
      <div className="md:px-4">
        <Footer />
      </div>
    </div>
  );
};

export default RootsLayout;
