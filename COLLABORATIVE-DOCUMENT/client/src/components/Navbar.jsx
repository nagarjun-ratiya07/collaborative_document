import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  DocumentTextIcon, 
  PlusIcon, 
  HomeIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="flex items-center group">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl mr-3 group-hover:from-blue-700 group-hover:to-blue-800 transition-all duration-200">
                <DocumentTextIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  CollabEdit
                </span>
                <div className="text-xs text-gray-500 -mt-1">Real-time collaboration</div>
              </div>
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-1"
          >
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                location.pathname === '/' 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <HomeIcon className="h-4 w-4" />
              <span className="hidden sm:inline font-medium">Home</span>
            </Link>
            
            <Link
              to="/document/new"
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <PlusIcon className="h-4 w-4" />
              <span className="hidden sm:inline font-medium">New Document</span>
            </Link>

            <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-xl transition-all duration-200">
              <UserCircleIcon className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
