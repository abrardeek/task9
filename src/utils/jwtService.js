require("dotenv").config();
const jwt = require("jsonwebtoken")
class JwtService {

    JWT_SECRET_KEY = process.env.JWT_SECRET_KEY
    JWT_SECRET_KEY_REFRESH = process.env.JWT_SECRET_KEY_REFRESH;

    signAccessToken = (payload) => {
        return jwt.sign(payload,this.JWT_SECRET_KEY, { expiresIn: "15m" })
    }
    verifyAccessToken = (token) => {
        return jwt.verify(token, this.JWT_SECRET_KEY)
    }
    signRefreashToken = (payload) => {
        return jwt.sign(payload,this.JWT_SECRET_KEY_REFRESH, { expiresIn: "7d" })
    }
    verifyRefreashToken = (token) => {
        return jwt.verify(token,this.JWT_SECRET_KEY_REFRESH)
    }
}


module.exports = new JwtService();
