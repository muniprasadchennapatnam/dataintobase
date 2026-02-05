const mongoose=require("mongoose");
const objSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    place:{
        type:String,
        
    }
})
const model = mongoose.model("object",objSchema)
module.exports=model