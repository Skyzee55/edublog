import fs from "fs";
import imageKit from "../config/imageKit.js";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";
import main from "../config/gemini.js";

export const AddBlog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublish } = JSON.parse(
      req.body.blog
    );
    const image = req.file;

    if (!title || !subTitle || !description || !category || !image) {
      return res.status(400).json({
        success: false,
        message: "Missing Required Fields",
      });
    }

    const fileBuffer = fs.readFileSync(image.path);

    // upload image ti imagekit
    const resImage = await imageKit.upload({
      file: fileBuffer,
      fileName: image.originalname,
      folder: "/blog",
    });

    const optimizedImageUrl = imageKit.url({
      path: resImage.filePath,
      transformation: [
        {
          quality: "auto",
        },
        {
          format: "webp",
        },
        {
          width: "1280",
        },
      ],
    });

    const newImage = optimizedImageUrl;

    const newBlog = await Blog.create({
      title,
      subTitle,
      description,
      category,
      image: newImage,
      isPublish,
    });

    res.status(201).json({
      success: true,
      message: "Success Create Blog",
      newBlog,
    });
  } catch (error) {
    console.log(`Error In Add Blog Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const GetAllBlog = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublish: true });

    res.status(200).json({
      success: true,
      blogs,
    });
  } catch (error) {
    console.log(`Error In Get All Blog Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const GetBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;
    const blog = await Blog.findById(blogId);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog Not Found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.log(`Error In Get Blog By Id Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const DeleteBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;
    await Blog.findByIdAndDelete(blogId);

    // Deleted All Comments associade with the blog

    await Comment.deleteMany({blog : blogId})

    res.status(200).json({
      success: true,
      message: "Delete Blog Successfully",
    });
  } catch (error) {
    console.log(`Error In Deleted Blog By Id Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const TogglePublish = async (req, res) => {
  try {
    const { id } = req.body;
    const blog = await Blog.findById(id);
    blog.isPublish = !blog.isPublish;

    await blog.save();

    res.status(200).json({
      success: true,
      message: "Blog Status Updated",
    });
  } catch (error) {
    console.log(`Error In Toggle Publish Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const AddCommnets = async (req, res) => {
  try {
    const { blog, name, content } = req.body;
    const comment = await Comment.create({ blog, name, content });

    res.status(200).json({
      success: true,
      message: "Comment Added",
      comment,
    });
  } catch (error) {
    console.log(`Error In Add Commnent Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const GetBlogComments = async (req,res) => {
  try {
    const { blogId } = req.body;

    const comments = await Comment.find({
      blog: blogId,
      isApproved: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      comments,
    });
  } catch (error) {
    console.log(`Error In Get All Blogs Controllers ${error.message} `);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const generateContent = async (req, res) => {
  try {
    const {prompt} = req.body
    const content  = await main(prompt + 'Generate blog content for this topic in full text format')

    res.status(200).json({
      success : true,
      content
    })
  } catch (error) {
    console.log(`Error In Generate conteng with ai Controller ${error.message}`)
    res.status(500).json({
      success : false,
      mesage : "Internal Server Error"
    })
  }
}