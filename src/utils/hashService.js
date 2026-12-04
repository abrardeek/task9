const bcrypt = require("bcryptjs")
const error = require("../middleware/error")
class HashService {
    hash = async (password) => {
        try {
            return await bcrypt.hash(password, 12)
        }
        catch (err) {
            throw new Error(err.massage)
        }
    }
    compare = async (passwordDB, password) => {
        try {
            return await bcrypt.compare(passwordDB, password)
        }
        catch (err) {
            throw new Error(err.massage)
        }
    }
}
module.exports = new HashService()