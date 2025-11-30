import express from "express"
import mongoose from "mongoose";

import cors from "cors";
import router from "./route/userRoute.js";

const app = express();

app.use(cors());


const port = 8070;
 app.use(express.json())

app.use("/",router)
app.listen(port, () => {
    console.log(`server listen at http://localhost:${port}`)
})

mongoose.connect("mongodb://localhost:27017/sufi").then(()=>{
    console.log ("mongobd connected succesful")
}).catch((error)=>console.log("mongobd not connect ",error))
