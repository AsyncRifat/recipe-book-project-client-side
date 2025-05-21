import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { IoEye, IoEyeOff } from 'react-icons/io5';
import { Link } from 'react-router';

const Register = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = e => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const { email, password, terms, ...restFormData } = Object.fromEntries(
      formData.entries()
    );

    // reset
    setErrorMessage('');
    setShowPassword(false);

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (passwordRegex.test(password) === false) {
      setErrorMessage(
        'Password must be at least 6 characters long and include both uppercase and lowercase letters.'
      );
      return;
    }

    if (!terms) {
      setErrorMessage('please fill up our conditions');
      return;
    }
    console.log(email, password, terms, restFormData);
  };
  return (
    <>
      <div className="mx-auto max-w-md p-4 rounded-md shadow sm:p-8 bg-gray-50 text-gray-800 raleway mt-5 md:mt-20">
        <h2 className="mb-3 text-3xl font-semibold text-center">
          Sign Up to your account
        </h2>
        <p className="text-sm text-center dark:text-gray-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="focus:underline hover:underline text-blue-600"
          >
            Sign in here
          </Link>
        </p>
        <div className="my-6 space-y-4">
          <button
            type="button"
            className="flex items-center justify-center w-full p-2 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600"
          >
            <FcGoogle size={28} />
            <p>Login with Google</p>
          </button>
        </div>

        <div className="flex items-center w-full my-4">
          <hr className="w-full text-gray-600" />
          <p className="px-3 text-gray-600">OR</p>
          <hr className="w-full text-gray-600" />
        </div>

        <form onSubmit={handleRegister} className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm">
                Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter Your Full Name"
                className="w-full px-3 py-2 border rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm">
                Email address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter Your eMail"
                className="w-full px-3 py-2 border rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm">
                Photo URL
              </label>
              <input
                type="text"
                name="photo"
                placeholder="Enter your photo URL"
                className="w-full px-3 py-2 border rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600"
              />
            </div>

            <div className="space-y-2 relative">
              <label htmlFor="password" className="text-sm">
                Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter Password"
                className="w-full px-3 py-2 border rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600"
              />
              <button
                type="button"
                onClick={() => {
                  setShowPassword(!showPassword);
                }}
                className="absolute top-9 right-8"
              >
                {showPassword ? <IoEyeOff size={20} /> : <IoEye size={20} />}
              </button>
            </div>

            {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          </div>

          <label className="label">
            <input type="checkbox" name="terms" className="checkbox" />
            Terms and Conditions
          </label>
          <button
            type="submit"
            className="w-full px-8 py-2 font-semibold rounded-md bg-green-400 text-[#331A15] rancho text-2xl"
          >
            Sign Up
          </button>
        </form>
      </div>
    </>
  );
};

export default Register;
