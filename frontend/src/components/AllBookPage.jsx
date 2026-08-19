import React from 'react'
import books from './dummyData'
import Navbar from './Navbar';
import { Link } from 'react-router-dom';


const AllBookPage = () => {
   
    
    return (
        <div className='min-h-screen bg-gray-100'>
            <Navbar />

            <div className='px-6 py-8'>
                <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>
                    All Books
                </h1>

                {books.length === 0 ? (
                    <p className='text-center text-gray-500 text-lg'>
                        No books available
                    </p>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {books.map((book) => {
                            return (
                                <Link
                                    to={`/show-details/${book.id}`}
                                    key={book.id}
                                    className='border border-gray-200 block p-6 rounded-2xl bg-white text-gray-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300'
                                >
                                    <h3 className='text-lg font-semibold mb-3'>
                                        Book Name : <span className='text-indigo-600'>{book.bookname}</span>
                                    </h3>

                                    <h3 className='text-gray-600 mb-2'>
                                        Author Name : <span className='font-medium text-gray-800'>{book.authorname}</span>
                                    </h3>

                                    <h3 className='text-gray-600'>
                                        Published Date : <span className='font-medium text-gray-800'>{book.publishedDate}</span>
                                    </h3>
                                </Link>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}


export default AllBookPage