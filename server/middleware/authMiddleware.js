import jwt from 'jsonwebtoken'


const checkAuth = (req, res, next) => {
    const token = req.headers.authorization

    try {
        jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (error) {
        res.status(500).json({
            success : false,
            message : "invalid token Please Login"
        })
    }
}

export default checkAuth