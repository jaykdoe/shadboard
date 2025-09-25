import React from 'react';

const FloatingToolbar = () => {
  return (
    <div className="flex items-center justify-between max-w-md px-6 py-3 mx-auto transition-all duration-300 bg-white rounded-full shadow-lg bg-opacity-80 backdrop-blur-md hover:shadow-xl hover:bg-opacity-90">
      <button title="Image"  className="mx-2 text-red-500 transition-transform duration-200 ease-in-out rounded-full hover:text-red-600 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500">
        <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </button>
      <button title="Wave"  className="mx-2 text-gray-600 transition-all duration-200 ease-in-out rounded-full hover:text-gray-800 hover:rotate-12 focus:outline-none focus:ring-2 focus:ring-gray-500">
        <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </button>
      <button title="Add"  className="p-1 mx-2 text-gray-600 transition-all duration-200 ease-in-out rounded-full hover:text-gray-800 hover:bg-gray-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500">
        <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </button>
      <button title="Remove"  className="mx-2 text-gray-600 transition-transform duration-200 ease-in-out rounded-full hover:text-gray-800 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gray-500">
        <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </button>
      <button title="Options" className="mx-2 text-gray-600 transition-all duration-200 ease-in-out rounded-full hover:text-gray-800 hover:rotate-180 focus:outline-none focus:ring-2 focus:ring-gray-500">
        <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

export default FloatingToolbar;
