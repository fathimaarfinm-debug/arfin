import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AppContext from '../context/AppContext';

const Navbar = () => {
  const { user, cart, logout } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-2xl font-bold text-slate-900">
          CampusKart
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link to="/products" className="text-slate-600 hover:text-indigo-600">
            Marketplace
          </Link>
          <Link to="/orders" className="text-slate-600 hover:text-indigo-600">
            Orders
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-slate-700 hover:text-indigo-600">
            Cart
            <span className="absolute -right-3 -top-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-indigo-600 px-2 text-xs text-white">
              {cart?.items?.length || 0}
            </span>
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="text-slate-600 hover:text-indigo-600">
                {user.name}
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 hover:bg-slate-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-slate-600 hover:text-indigo-600">
                Login
              </Link>
              <Link className="rounded-full bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700" to="/register">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
