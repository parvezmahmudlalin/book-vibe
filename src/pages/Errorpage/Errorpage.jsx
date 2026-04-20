import React from 'react';
import { Link } from 'react-router';

const Errorpage = () => {
  return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-4">
      
      <div className="text-center space-y-6">
        
        {/* Error Code */}
        <h1 className="text-7xl md:text-9xl font-extrabold tracking-widest">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl md:text-4xl font-bold">
          Page Not Found
        </h2>

        <p className="text-white/80 max-w-md mx-auto">
          Sorry, the page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <Link to="/">
          <button className="mt-4 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-lg hover:bg-gray-100 transition duration-300">
            Go Home
          </button>
        </Link>

      </div>

    </div>
  );
};

export default Errorpage;