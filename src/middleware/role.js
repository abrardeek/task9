const auth=require("./auth")
const collection = require("../utils/collection");
const role = (roles) => (req, res, next) => {
    const role = req._user.role;
    if (!roles.includes(role)){
        return res.status(403).json(collection.error("You Can Not Make this action"))
    }
    next();
}
const authRole=(roles)=>[
    auth,
    role(roles)
]
module.exports=authRole