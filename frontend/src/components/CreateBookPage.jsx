import React, { useState } from "react";
import Navbar from "./Navbar";

const CreateBookPage = () => {
  const [formdata, setFormdata] = useState({
    bookname: "",
    authorname: "",
    publishedDate: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formdata);
  }

  function handleChange(e) {
    const { value, name } = e.target;

    setFormdata({
      ...formdata,
      [name]: value,
    });
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <form
        onSubmit={handleSubmit}
        action=""
        className="max-w-xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg"
      >
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-8">
          Create Your Book
        </h1>

        <div className="mb-5">
          <label
            htmlFor="bookname"
            className="block text-gray-700 font-semibold mb-2"
          >
            Book Name
          </label>

          <input
            name="bookname"
            type="text"
            id="bookname"
            placeholder="Enter Book Name"
            value={formdata.bookname}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="authorname"
            className="block text-gray-700 font-semibold mb-2"
          >
            Author Name
          </label>

          <input
            name="authorname"
            type="text"
            id="authorname"
            placeholder="Enter Author Name"
            value={formdata.authorname}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="pdate"
            className="block text-gray-700 font-semibold mb-2"
          >
            Published At
          </label>

          <input
            name="publishedDate"
            type="date"
            id="pdate"
            value={formdata.publishedDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <button
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateBookPage;