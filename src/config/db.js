require ("dotenv").config()
const mongoose = require("mongoose")
const connect = async (app) => {
    const MONGODB_URL = process.env.MONGODB_URL
    return mongoose.connect(MONGODB_URL).then(e => {
        console.log("connected to DB sucessfully")
      if(app){
        const PORT = process.env.PORT||3000
        app.listen(PORT, () => {
            console.log("server is running")
        })}
    }
    ).catch(err => {
        console.log("error in connecting to DB", err.message)
        process.exit(0)
    },

    )
}
module.exports = connect;