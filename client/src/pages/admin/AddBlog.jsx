import React, { useEffect, useRef, useState } from "react";
import { assets, blogCategories } from "../../assets/assets";
import Quill from "quill";
import { UseAppContext } from "../../context/appContext";
import toast from "react-hot-toast";
import {parse} from 'marked'

const AddBlog = () => {

  const {axios} = UseAppContext()
  const [isAdding, setIsAdding ] = useState(false)
  const [loading, setLoading ] = useState(false)

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(false);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("Startup");
  const [isPublish, setIsPublish] = useState(false);

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      setIsAdding(true)
      const blog = {title, subTitle, description : quillRef.current.root.innerHTML, category, isPublish}
      const formData = new FormData()
      formData.append('blog', JSON.stringify(blog))
      formData.append('image', image)

      const {data} = await axios.post('/api/blog/add', formData)

      if(data.success) {
        toast.success(data.message);
        setImage(false)
        setTitle('')
        quillRef.current.root.innerHTML = ''
        setCategory('Math')
      }else {
        toast.error(data.message)
      }

      
    } catch (error) {
      toast.error(error.response.data.message)
    }finally {
      setIsAdding(false)
    }
  };

  const generateContent = async () => {
    if(!title) return toast.error('Please input a title')
    try {
      setLoading(true)
      const {data} = await axios.post('/api/blog/generate', {prompt : title})
      if(data.success) {
        quillRef.current.root.innerHTML = parse(data.content)
      }else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }finally{
      setLoading(false)
    }

  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
      });
    }
  }, []);

  return (
    <form
      className="flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll"
      onSubmit={onSubmitHandler}>
      <div className="bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded">
        <p>Upload Thumbnail</p>
        <label htmlFor="image">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt=""
            className="mt-2 h-16 rounded cursor-pointer"
          />
          <input
            type="file"
            id="image"
            hidden
            required
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>

        <p className="mt-4">Blog Title</p>
        <input
          type="text"
          placeholder="Type Blog Title Here..."
          className="w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />

        <p className="mt-4">Sub Title</p>
        <input
          type="text"
          placeholder="Type Here..."
          className="w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded"
          onChange={(e) => setSubTitle(e.target.value)}
          value={subTitle}
        />

        <p className="mt-4">Blog Description</p>
        <div className="max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative">
          <div ref={editorRef} />
          <button
            type="button"
            className="absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer"
            onClick={generateContent}
            disabled={loading}>
            {loading ? 'Generated...' : 'Generate With Ai'}
          </button>
        </div>

        <p className="mt-4">Blog Category</p>
        <select
          name="category"
          className="mt-2 px-3 py-2 border border-gray-300 text-gray-500 outline-none rounded"
          onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          {blogCategories.map((item, index) => {
            return (
              <option value={item} key={index}>
                {item}
              </option>
            );
          })}
        </select>

        <div className="flex gap-2 mt-4">
          <p>Publish Now</p>
          <input
            type="checkbox"
            checked={isPublish}
            className="scale-125 cursor-pointer "
            onChange={(e) => setIsPublish(e.target.checked)}
          />
        </div>

        <button
          disabled={isAdding}
          type="submit"
          className="mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm">
          {isAdding ? 'Adding...' : 'Add Blog'}
        </button>
      </div>
    </form>
  );
};

export default AddBlog;
