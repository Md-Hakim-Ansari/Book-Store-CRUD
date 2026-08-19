import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <header className='flex items-center justify-between px-10 py-6 bg-amber-500 rounded-2xl text-xl shadow-md'>
        
        <figure className='text-3xl font-bold text-gray-900'>
          Books Store
        </figure>

        <nav className='flex items-center gap-10'>
          <Link
            to={"/"}
            className='hover:text-white transition duration-300'
          >
            Home
          </Link>

          <Link
            to={"/all-book"}
            className='hover:text-white transition duration-300'
          >
            All-Books
          </Link>

          <Link
            to={"/create"}
            className='hover:text-white transition duration-300'
          >
            Create-Books
          </Link>
        </nav>

      </header>
    </div>
  )
}

export default Navbar