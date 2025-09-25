import jwt from 'jsonwebtoken'
import 'dotenv/config'

const token = (userEmail) => {
    return jwt.sign({userEmail}, process.env.JWT_SECRET)
}

export default token