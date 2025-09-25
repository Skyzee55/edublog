import express from 'express'
import { AddBlog, AddCommnets, DeleteBlogById, generateContent, GetAllBlog, GetBlogById, GetBlogComments, TogglePublish } from '../controllers/blogController.js'
import upload from '../middleware/multer.js'
import checkAuth from '../middleware/authMiddleware.js'


const router = express.Router()

router.post("/add",upload.single('image'),checkAuth ,AddBlog)
router.get('/all', GetAllBlog )
router.get('/:blogId', GetBlogById)
router.post('/delete/:blogId', checkAuth, DeleteBlogById)
router.post('/toggle-publish', checkAuth, TogglePublish)

router.post('/add-comment', AddCommnets)
router.post('/comments', GetBlogComments)

router.post('/generate', checkAuth, generateContent)


export default router