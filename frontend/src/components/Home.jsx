import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl text-center">

          <p className="text-indigo-600 font-semibold text-lg mb-4">
            📚 Welcome to Book Management System
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
            Manage Your
            <span className="text-indigo-600"> Books </span>
            Easily
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Keep track of your books, authors, and publication dates in one
            simple place. Add new books, explore your collection, and view
            complete book details with ease.
          </p>

          <div className="flex justify-center gap-5">
            <Link
              to="/all-book"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 shadow-md"
            >
              Explore Books
            </Link>

            <Link
              to="/create"
              className="border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              Add New Book
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="text-3xl mb-3">📖</div>
              <h2 className="text-xl font-bold text-gray-800">
                Manage Books
              </h2>
              <p className="text-gray-500 mt-2">
                Easily manage your complete book collection.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="text-3xl mb-3">✍️</div>
              <h2 className="text-xl font-bold text-gray-800">
                Track Authors
              </h2>
              <p className="text-gray-500 mt-2">
                Keep author information organized and accessible.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="text-3xl mb-3">📅</div>
              <h2 className="text-xl font-bold text-gray-800">
                Publication Details
              </h2>
              <p className="text-gray-500 mt-2">
                Store and view publication dates for every book.
              </p>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;