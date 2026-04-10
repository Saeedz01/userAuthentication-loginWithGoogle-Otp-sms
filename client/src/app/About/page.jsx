'use client';

import useAuth from "../Components/isLoggedin/isLoggedin";

const AboutPage = () => {
  const { loggedIn, loading } = useAuth();
  console.log( loggedIn, loading);
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex gap-2">
          <span className="size-3 animate-ping rounded-full bg-indigo-600"></span>
          <span className="size-3 animate-ping rounded-full bg-indigo-600 [animation-delay:0.2s]"></span>
          <span className="size-3 animate-ping rounded-full bg-indigo-600 [animation-delay:0.4s]"></span>
        </div>
      </div>
    );
  }


  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-xl font-semibold text-gray-700 text-center">
          Please log in to view this page.
        </h1>
      </div>
    );
  }

 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 via-teal-500 to-cyan-500">
      <div className="bg-white bg-opacity-80 p-10 rounded-xl shadow-lg text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">About Us</h1>
        <p className="text-gray-700 text-lg">
          We are passionate about delivering the best solutions to our clients.
          Our team combines creativity, technology, and strategy to help your business grow.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;