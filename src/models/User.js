const mongoose = require("mongoose")
const Enums = require("../constants/enums")
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: Enums.ROLE,
    default: "user",
  },
  phone: {
    type: String,
    trim: true,

  },
  avatar: {
    type: String,
  },
   refreshToken: String
}, { timestamps: true })
userSchema.static("findByEmail", async function (email) {
  return await this.findOne({ email });
})

const User = mongoose.model("User", userSchema)
module.exports = User

