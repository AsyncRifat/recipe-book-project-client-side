import React, { useContext, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { IoEye, IoEyeOff } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthContext';
import Swal from 'sweetalert2';

const Register = () => {
  const { createUser, updateUser, setUser } = useContext(AuthContext);

  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = e => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;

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
    console.log(name, email, password, terms, photo);

    createUser(email, password)
      .then(result => {
        const user = result.user;
        console.log(user);

        // update
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            Swal.fire({
              position: 'top-end',
              icon: 'success',
              title: 'Your account has been created',
              showConfirmButton: false,
              timer: 1500,
              width: '400px',
            });
          })
          .catch(error => {
            console.log(error.message);
            setUser(user);
          });
        navigate('/home');
      })
      .catch(error => {
        setErrorMessage(error.message);
      });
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
            to="/authentication/login"
            className="focus:underline hover:underline text-blue-600"
          >
            Sign in here
          </Link>
        </p>

        <div className=" w-full my-4">
          <hr className=" text-gray-300" />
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
                required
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

            <div className="mt-2 relative">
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
            Register
          </button>
        </form>
      </div>
    </>
  );
};

export default Register;
