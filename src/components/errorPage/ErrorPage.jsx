import React from 'react';
import { Link, useLocation, useRouteError } from 'react-router';
import Footer from '../Footer';
import Header from '../Header';

const ErrorPage = () => {
  const error = useRouteError();
  const location = useLocation();
  const statusCode = error?.status || 404;
  return (
    <>
      <Header />
      <div className="py-24 flex flex-col justify-center items-center">
        <img
          className="w-[20%] rounded-3xl shadow-2xl"
          src="https://i.ibb.co/JFWJK0VF/food.png"
          alt="not found"
        />
        <h1 className="mb-2 mt-5 text-3xl font-light text-red-500">
          {`${statusCode} -page not found`}
        </h1>
        <p className="mb-3 text-xl font-bold text-gray-900 md:text-2xl">
          {`Data Not Found: ${location.pathname}`}
        </p>

        <Link to="/">
          <button className="btn py-2 text-center bg-[#0EA106] my-2 rounded-3xl  text-white ">
            Back Home
          </button>
        </Link>
      </div>
      <Footer />
    </>
  );
};

export default ErrorPage;
