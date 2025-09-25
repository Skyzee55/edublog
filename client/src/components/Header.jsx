import React, { useRef } from "react";
import { assets } from "../assets/assets";
import { UseAppContext } from "../context/appContext";

const Header = () => {

  const {setInput, input} = UseAppContext()

  const inputRef = useRef()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setInput(inputRef.current.value)
  }

  const onClear = () => {
    setInput('')
    inputRef.current.value = ''
  }


  return (
    <div className="mx-8 sm:mx-16 xl:mx-24 relative">
      <div className="text-center mt-20 mb-8">
        <div className="inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 roundedfull text-sm text-primary rounded-full ">
          <p>New Ai Features Intergreted</p>
          <img src={assets.star_icon} alt="Start Icon" className="w-2.5" />
        </div>

        <h1 className="text-3xl sm:text-6xl font-semibold sm:leading-16 text-gray-700">
          Your Own <span className="text-primary">Blogging</span> <br />{" "}
          Platform
        </h1>
        <p className="text-gray-500 my-6 sm:my-8 max-w-2xl m-auto max-sm:text-xs">
          Quick Blog is a simple and modern platform to write, share, and
          discover stories. Create posts easily and connect with readers around
          the world.
        </p>

        <form className="flex justify-between max-w-lg max-sm:scale-75 mx-auto border border-gray-300 bg-white rounded overflow-hidden" onSubmit={onSubmitHandler}>
          <input
            type="text"
            placeholder="Search Blog"
            required
            className="w-full pl-4 outline-none "
            ref={inputRef}
          />
          <button
            type="submit"
            className="bg-primary text-white px-8 py-2 m-1.5 rounded hover:scale-105 transition-all cursor-pointer">
            Search
          </button>
        </form>
      </div>
      <div className="text-center">
        {input && (
          <button onClick={onClear} className="border font-light text-xs py-1 px-3 rounded-sm shadow-custom-sm cursor-pointer">Clear</button>
        )}
      </div>
      <img
        src={assets.gradientBackground}
        alt="header background"
        className="absolute -top-50 -z-1 opacity-50"
      />
    </div>
  );
};

export default Header;
