import express from "express"
import cors from "cors"
import 'dotenv/config'
import connectDB from "./config/mongodb.js"
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";

//Aap config
const app = express()
const port = process.env.PORT || 4000
connectDB()

// middlewares
app.use(express.json())
app.use(cors())

//api endpoints

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/notes", noteRoutes);

app.use(errorHandler);


app.get('/', (req,res) => {
    res.send("API working")
})

app.listen(port, ()=>console.log("server started on port:"+ port))