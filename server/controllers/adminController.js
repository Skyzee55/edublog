import Blog from "../models/Blog.js"
import Comment from "../models/Comment.js"
import token from "../utils/createToken.js"


export const AdminLogin = async (req, res) => {

    const adminEmail = process.env.ADMIN_EMAIL
    const AdminPass = process.env.ADMIN_PASSWORD
    
    try {
        const {email, password} = req.body

        if(!email || !password) {
           return res.status(400).json({
                message : "Email or Password Required",
            })
        }

        if(email !== adminEmail || password !== AdminPass) {
            return res.status(400).json({
                success : false,
                message : "Email Or Password Invalid"
            })
        }

        const jwtToken = token(email)

        res.status(200).json({
            success : true,
            token : jwtToken
        })

    } catch (error) {
        console.log("error in Admin Login" + error)
        res.status(500).json({
            success : false,
            message : "Internal Server Error",
        })
    }
}


export const GetAllBlogsAdmin = async (req, res) => {
    try {
        const blogs = await Blog.find({}).sort({createdAt : -1})
        res.status(200).json({
            success : true,
            blogs
        })
    } catch (error) {
        console.log(`Error In Get All Blog Admin Controllers ${error.message} `)
        res.status(500).json({
            success : false,
            message : "Internal Server Error"
        })       
    }
}


export const GetAllCommentsAdmin = async (req, res) => {
    try {
        const comments = await Comment.find({}).populate('blog').sort({createdAt : -1})
        res.status(200).json({
            success : true,
            comments
        })
    } catch (error) {
        console.log(`Error In Get All Comments Admin Controllers ${error.message} `)
        res.status(500).json({
            success : false,
            message : "Internal Server Error"
        })       
    }
}

export const GetDashboard = async (req, res) => {
    try {
        const recentBlog = await Blog.find({}).sort({createdAt : -1}).limit(5)
        const blogs = await Blog.countDocuments()
        const comments = await Comment.countDocuments()
        const draft = await Blog.countDocuments({isPublish : false})

        const dashboardData = {
            blogs,comments,draft,recentBlog
        }

        res.status(200).json({
            success : true,
            dashboardData
        })
    } catch (error) {
        console.log(`Error In Get Dashboard Controllers ${error.message} `)
        res.status(500).json({
            success : false,
            message : "Internal Server Error"
        })       
    }
}


export const DeletedCommentById = async (req,res) => {
    try {
        const {id} = req.body
        await Comment.findByIdAndDelete(id);

        res.status(200).json({
            success : true,
            message : "Comments Deleted Successfully"
        })
        
    } catch (error) {
        console.log(`Error In DeletedCommentsById Admin Controllers ${error.message} `)
        res.status(500).json({
            success : false,
            message : "Internal Server Error"
        })  
    }
}


export const ApprovedCommentById = async (req, res) => {
    try {
        const {id} = req.body
        
        await Comment.findByIdAndUpdate(id, {isApproved : true} )
        res.status(200).json({
            success : true,
            message : "Comments Approved"
        })

    } catch (error) {
        console.log(`Error In Apprpved Comment ById Controllers ${error.message} `)
        res.status(500).json({
            success : false,
            message : "Internal Server Error"
        })  
    }
}

