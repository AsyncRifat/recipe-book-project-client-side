import React, { useContext } from 'react';
import { BsFillMenuButtonWideFill } from 'react-icons/bs';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthContext';

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // logOut
  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        alert('Log out successful');
        navigate('/authentication/login');
      })
      .catch(error => {
        console.log(error.message);
      });
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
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
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/all-recipe">All Recipe</NavLink>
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
            onClick={() => navigate('/')}
            className=" flex items-center cursor-pointer"
          >
            <img
              src={'https://i.ibb.co/DHFCn3S7/logo.png'}
              alt=""
              className="w-14 h-14"
            />
            <p className="text-2xl text-amber-950 rancho font-semibold">
              RECIPE
            </p>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex lg:items-center">
          <ul className="menu menu-horizontal px-1 gap-1 ">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/all-recipe">All Recipe</NavLink>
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
          {user && <p>{user.displayName}</p>}

          {user ? (
            <button
              onClick={handleSignOut}
              className="py-1.5 px-3 bg-red-500 rounded-3xl text-white"
            >
              Log out
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                className="px-4 py-1.5 bg-amber-400 rounded-md"
                to="/authentication/login"
              >
                Log In
              </Link>
              <Link
                className="px-4 py-1.5 bg-green-400 rounded-md"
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
