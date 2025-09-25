import React, { useState } from "react";
import { blog_data, blogCategories } from "../assets/assets";
import { motion } from "motion/react";
import BlogCard from "./BlogCard";
import { UseAppContext } from "../context/appContext";

const BlogListPage = () => {

  const {blogs, input} = UseAppContext()

  const filteredBlogs = () => {
    if(input === '') {
      return blogs
    }

    return blogs.filter((blog) => blog.title.toLowerCase().includes(input.toLowerCase()) || blog.category.toLowerCase().includes(input.toLowerCase()))
  }

  const [menu, setMenu] = useState("All");
  return (
    <div>
      <div className="flex justify-center gap-4 sm:gap-8 my-10 relative">
        {blogCategories.map((item) => (
          <div className="relative" key={item}>
            <button
              className={`cursor-pointer text-gray-500 ${
                menu === item && "text-white px-4 pt-0.5"
              }`}
              onClick={() => setMenu(item)}>
              {item}
              {menu === item && (
                <motion.div
                  layoutId="underline"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute left-0 right-0 top-0 h-7 -z-1 bg-primary rounded-full"></motion.div>
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40">
        {/* --- Blog Card --- */}
        {filteredBlogs().filter((blog) => menu === "All" ? true : blog.category === menu).map((blogs) => (
            <BlogCard blog={blogs} key={blogs._id}/>
        ) )}
      </div>
    </div>
  );
};

export default BlogListPage;


// 6:1:23