import React from 'react';
import { CiFacebook, CiInstagram, CiLinkedin, CiTwitter } from 'react-icons/ci';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <>
      <footer className="px-1 md:px-4 pt-4 md:pt-8 pb-2 md:pb-4 dark:bg-gray-800 bg-gray-100 text-gray-600">
        <div className="container flex flex-wrap items-center justify-center mx-auto space-y-4 sm:justify-between sm:space-y-0">
          <div className="flex flex-row pr-3 space-x-4 sm:space-x-8 gap-5">
            <div>
              <img
                src={'https://i.ibb.co/DHFCn3S7/logo.png'}
                alt="logo"
                className="w-14 h-14 rounded-full bg-gray-200"
              />
              <h3 className="text-xl rancho font-semibold text-amber-950 dark:text-gray-50">
                RECIPE
              </h3>
            </div>
            <div>
              <h3 className="text-lg font-semibold dark:text-gray-50">
                Contact :
              </h3>
              <ul className="font-light dark:text-gray-50">
                <li>Email: ibrahim3rifat@gmail.com</li>
                <li>Phone: +880 1234-567897</li>
              </ul>
            </div>
          </div>
          <ul className="flex flex-wrap pl-3 space-x-4 sm:space-x-8">
            <li>
              <Link to={'https://www.linkedin.com/in/ibrahim-rifat/'}>
                <CiLinkedin
                  size={30}
                  className="bg-gray-300 rounded-full p-0.5 dark:text-gray-950"
                />
              </Link>
            </li>
            <li>
              <Link to={'https://www.facebook.com/IbrahimRifatOfficial'}>
                <CiFacebook
                  size={30}
                  className="bg-gray-300 rounded-full dark:text-gray-950"
                />
              </Link>
            </li>
            <li>
              <Link to={'https://x.com/itsIbrahimRifat'}>
                <CiTwitter
                  size={30}
                  className="bg-gray-300 rounded-full dark:text-gray-950"
                />
              </Link>
            </li>
          </ul>
        </div>
        <div className=" w-full p-4">
          <hr className=" text-gray-200" />
        </div>
        <div className="py-1 text-sm text-center dark:text-gray-600">
          © 2025 Company Co. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
