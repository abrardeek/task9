const bcrypt = require("../utils/hashService")
const jwt = require("../utils/jwtService")
const User = require("../models/User");
const collection = require("../utils/collection");
class authController {
    signUp = async (req, res) => {
        const { name, email, password } = req.body;
        const emailCheck = await User.findByEmail(email)
        if (emailCheck) {
            return res.status(400).json(collection.error("the email already exist"))
        }
        const data = {
            name, email, password
        }
        data.password = await bcrypt.hash(data.password)
        let user = await User.create(data)
        user = user.toObject();
        delete user.password;
        res.status(201).json(collection.success("Account created successfully", user))

    }
    login = async (req, res) => {
        const { email, password } = req.body;

        const user = await User.findByEmail(email)
        if (!user) return res.status(404).json(collection.error("Email not found"))

        const compare = await bcrypt.compare(password, user.password)
        if (!compare) return res.status(404).json(collection.error("كلمة السر خطا"))

        const accessToken = jwt.signAccessToken({ email, _id: user.id })
        const refreshToken = jwt.signRefreashToken({ email, _id: user.id })

        user.refreshToken = refreshToken
        await user.save()

        res.status(200).json(collection.success("تم تسجيل الدخول", {
            accessToken, refreshToken
        }))
    }
    logout = async(req, res) => {
        const user = await User.findById(req._user._id)
        user.refreshToken = null,
            await user.save(),
            res.status(200).json(collection.success(""))
    }
    me = async(req, res) => {
        const id = req._user._id
        const user = await User.findById(id).select("-password")
        res.status(200).json(collection.success("", user))
    }
    updateProfile = async(req, res) => {
        const { name, phone, avatar } = req.body
        const user = await User.findById(req._user._id).select("-password")
        user.name = user.name || name
        user.phone = user.phone || phone
        user.avatar = user.avatar || avatar
        await user.save()
        res.status(200).json(
            collection.success("Updated Profile Successfully", user))
 
              refreshToken = async (req, res) => {
  
        const { token } = req.body;

      
        if(!token) return res.status(401).json(
            collection.error("RefreshToken is required")
        )

      
        const user = await User.findOne({ refreshToken: token });

        if(!user) return res.status(401).json(
            collection.error("Invalid RefreshToken")
        )

    
        const accessToken = jwtService.signAccessToken({ 
            email: user.email,
            _id: user._id
        })
      
        const refreshToken = jwtService.signRefreshToken({ 
            email: user.email,
            _id: user._id
        })

  
        user.refreshToken = refreshToken;
        await user.save();

    
        res.status(200).json(
            collection.success("Refreshed Token Successfully", {
                accessToken,
                refreshToken
            })
        )
    }


    }
}
module.exports = new authController()