require("dotenv").config()
const express=require("express")
const app=express()
const connect=require("./config/db")

const { limiter } = require("./middleware/limiter");
const notFound=require("./middleware/notFound")
const morgan=require("morgan")
const { error } = require("./utils/collection")

app.use(morgan("dev"))
app.use(express.json());
app.use(limiter)

app.use("/api/admin",require("./routes/admin.routes"));
app.use("/api/auth",require("./routes/auth.routes"));
app.use("/api/test-drives",require("./routes/testDrive.routes"));
app.use("/api/cars",require("./routes/car.routes"));

app.use(error)
app.use(notFound)
connect(app)