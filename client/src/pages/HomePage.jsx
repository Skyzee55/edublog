import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import BlogListPage from '../components/BlogListPage'
import NewsLetter from '../components/NewsLetter'
import Footer from '../components/Footer'

const HomePage = () => {
  
  return (
    <>
        <Navbar/>
        <Header/>
        <BlogListPage/>
        <NewsLetter/>
        <Footer/>
    </>
  )
}

export default HomePage