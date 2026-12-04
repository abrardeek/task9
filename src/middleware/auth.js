const collection = require("../utils/collection")
const jwtService = require("../utils/jwtService");
const User = require("../models/User");
const auth = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization; 

        if(!authorization) return res.status(401).json(
            collection.error("UnAuthorized")
        )
    
        const token = authorization.split(" ")[1]; 
        const decoded = jwtService.verifyAccessToken(token);
    
        const { email, _id } = decoded;
    
        const user = await User.findByEmail(email);
    
        if(!user) return res.status(401).json(
            collection.error("UnAuthorized")
        )
        req._user = user;
    
        next();
    } catch(err) {
        return res.status(401).json(
            collection.error("UnAuthorized", err.message)
        )
    }
}

module.exports = auth