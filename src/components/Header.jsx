import React, { useContext, useEffect, useState } from 'react';
import { BsFillMenuButtonWideFill } from 'react-icons/bs';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthContext';
import Swal from 'sweetalert2';
import { CiDark, CiLight } from 'react-icons/ci';

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);

  const [theme, setTheme] = useState('light');

  useContext(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (systemPrefersDark) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // logOut
  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        navigate('/authentication/login');
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'LogOut Successful',
          showConfirmButton: false,
          timer: 1500,
          width: '300px',
        });
      })
      .catch(error => {
        console.log(error.message);
      });
  };

  return (
    <>
      <div className="navbar bg-base-400 shadow-lg">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <BsFillMenuButtonWideFill size={20} />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-1 shadow"
            >
              <li>
                <NavLink to="/home">Home</NavLink>
              </li>
              <li>
                <NavLink to="/">All Recipe</NavLink>
              </li>
              <li>
                <NavLink to="/add-recipe">Add Recipe</NavLink>
              </li>
              <li>
                <NavLink to="/my-recipe">My Recipe</NavLink>
              </li>
            </ul>
          </div>
          <div
            onClick={() => navigate('/home')}
            className=" flex items-center cursor-pointer"
          >
            <img
              src={'https://i.ibb.co/DHFCn3S7/logo.png'}
              alt=""
              className="w-14 h-14"
            />
            <p className="text-2xl dark:text-gray-50 text-amber-800 rancho font-semibold">
              RECIPE
            </p>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex lg:items-center">
          <ul className="menu menu-horizontal px-1 gap-1 dark:text-gray-50 ">
            <li>
              <NavLink to="/home">Home</NavLink>
            </li>
            <li>
              <NavLink to="/">All Recipe</NavLink>
            </li>
            <li>
              <NavLink to="/add-recipe">Add Recipe</NavLink>
            </li>
            <li>
              <NavLink to="/my-recipe">My Recipe</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end gap-4 md:mr-2">
          <section>
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'}`}
              className=" p-2 rounded-full bg-gray-200 dark:bg-gray-900 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {theme === 'dark' ? (
                <span className="text-yellow-300 text-xl">
                  <CiLight size={20} />
                </span>
              ) : (
                <span className="text-gray-900 text-xl">
                  <CiDark />
                </span>
              )}
            </button>
          </section>

          {user ? (
            <div className="relative group w-8 h-8 inline-block">
              <img
                src={user.photoURL}
                alt="Profile photo"
                className="w-8 h-8 rounded-full border border-base-700 cursor-pointer object-cover"
                onClick={() => {
                  setShowDetails(!showDetails);
                }}
              />
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 text-xs bg-gray-400 text-amber-700 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                {user.displayName}
              </div>

              {showDetails && (
                <div className="absolute -right-4 mt-8  bg-gray-100 border border-gray-300 rounded z-20 p-4  flex flex-col items-center space-y-3">
                  <img
                    src={user.photoURL}
                    alt="user photo"
                    className="w-24 h-24 rounded-full border object-cover"
                  />
                  <div className="text-lg">
                    <p className="dark:text-gray-950">
                      <span className=" font-semibold">Name:</span>{' '}
                      {user.displayName}
                    </p>
                    <p className="dark:text-gray-950">
                      {' '}
                      <span className="font-semibold">Email: </span>
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="py-1.5 px-3 bg-red-500 rounded-3xl text-white"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                className="px-4 py-1.5 bg-white border border-gray-200 rounded-md"
                to="/authentication/login"
              >
                Log In
              </Link>
              <Link
                className="px-4 py-1.5 bg-green-400 rounded-md hidden sm:block"
                to="/authentication/register"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
