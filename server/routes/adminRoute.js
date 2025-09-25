import express from "express";
import { AdminLogin, ApprovedCommentById, DeletedCommentById, GetAllBlogsAdmin, GetAllCommentsAdmin, GetDashboard } from "../controllers/adminController.js";
import checkAuth from "../middleware/authMiddleware.js";


const router = express.Router()

router.post('/login', AdminLogin)

router.get("/comments",checkAuth, GetAllCommentsAdmin)
router.get("/blogs",checkAuth, GetAllBlogsAdmin)
router.post("/delete-comment",checkAuth, DeletedCommentById)
router.post("/approved-comment",checkAuth, ApprovedCommentById)
router.get("/dashboard",checkAuth, GetDashboard)


export default router