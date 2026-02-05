const express = require("express")
const mongoose=require("mongoose")
const bodyparser=require("body-parser")
const dotenv=require("dotenv")
const postRout=require("./routs/post")
const cors=require("cors")
const app=express()
app.use(cors())
app.use(bodyparser.json())
app.use(express.json())
dotenv.config()
const PORT=process.env.port;



mongoose.connect("mongodb+srv://chmuniprasad06_db_user:Muni2005@cluster0.ai01f7h.mongodb.net/products?appName=Cluster0")
.then( () => {
    console.log("database connected sucessfully")
})
.catch((error)=>{
    console.log("error")
})
app.use("/prodects",postRout)
app.listen(PORT,(req,res)=>{
    console.log(`server running at sucessfully ${PORT}`)
})