import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import { lazy, Suspense } from 'react'
  const CreateBookPage = lazy(()=>import("./components/CreateBookPage"))
  const AllBookPage = lazy(()=>import("./components/AllBookPage"))
  const SingleBookPage = lazy(()=>import("./components/SingleBookPage"))
  const Home = lazy(()=>import("./components/Home"))


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/all-book' element={<AllBookPage />} />
        <Route path='/create' element={<CreateBookPage />} />
        <Route path='/show-details/:id' element={<SingleBookPage />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App