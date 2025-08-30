import React from 'react';
import { MdErrorOutline } from 'react-icons/md';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <img
        src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
        alt="404 Not Found"
        className="w-96 mb-8"
      />
      <div className="flex items-center gap-2 text-red-600 text-2xl font-semibold">
        <MdErrorOutline size={32} /> 404 - Page Not Found
      </div>
      <p className="text-gray-500 mt-2 mb-4">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
