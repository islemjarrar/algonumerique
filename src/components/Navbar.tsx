import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, Home, HelpCircle, Users, Menu } from 'lucide-react';
import logo from '../assets/logo.png';

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Accueil', Icon: Home },
    { path: '/calculator', label: 'Calculateur', Icon: Calculator },
    { path: '/help', label: 'Aide', Icon: HelpCircle },
    { path: '/about', label: 'À propos', Icon: Users },
  ];

  return (
    <nav className="bg-pink-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="h-12 w-12" />
              <span className="text-xl font-bold text-pink-700">Méthode de Cholesky</span>
            </Link>
          </div>

          {/* Navigation Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(({ path, label, Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${
                  isActive(path)
                    ? 'text-pink-700 bg-pink-200'
                    : 'text-pink-600 hover:text-pink-700 hover:bg-pink-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Bouton de navigation mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-pink-600 hover:text-pink-700 focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Menu de navigation mobile */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map(({ path, label, Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium ${
                    isActive(path)
                      ? 'text-pink-700 bg-pink-200'
                      : 'text-pink-600 hover:text-pink-700 hover:bg-pink-200'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
