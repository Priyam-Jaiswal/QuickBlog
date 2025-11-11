import React, { useState } from 'react'
import { blog_data, blogCategories } from '../assets/assets'
import { motion } from "framer-motion"
import BlogCard from './BlogCard'
import { useAppContext } from '../../context/AppContext'

const BlogList = () => {
  const [menu, setMenu] = useState("All")
  const {blogs, input} = useAppContext()

  const filteredBlogs = ()=>{
    if(input === ''){
      return blogs
    }
    return blogs.filter((blog)=> blog.title.toLowerCase().includes(input.
      toLowerCase()) || blog.category.toLowerCase().includes(input.toLowerCase()))
  }

  return (
    <div>
      <div className='flex justify-center gap-2 sm:gap-4 my-8 relative'>
        {blogCategories.map((item) => (
          <div key={item} className='relative'>
            <button
              onClick={() => setMenu(item)}
              className={`relative cursor-pointer text-gray-500 px-4 py-1.5 rounded-full
                ${menu === item ? 'text-white' : ''}`}
            >
              {menu === item && (
                <motion.div 
                  layoutId='underline' 
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className='absolute left-0 right-0 top-0 h-7 z-0 bg-primary rounded-full'
                />
              )}
              <span className='relative z-10'>{item}</span>
            </button>
          </div>
        ))}
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4
      gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40'>
        {filteredBlogs()
          .filter(blog => menu === "All" ? true : blog.category === menu)
          .map(blog => <BlogCard key={blog._id} blog={blog} />)}
      </div>
    </div>
  )
}

export default BlogList
