const object=require("../models/Obj")
const createobj=async (req ,res)=>{
    try{
        const {name,place}=req.body;
        const obj=new object({name,place})
        await obj.save();
         res.status(200).json(
           
            obj
        );
            
            

    }catch(error){
        console.log(error)
    }
}
const getobject=async (req ,res)=>{
    try{
       
        const objects=await object.find()
      
        res.status(200).json(
           
           objects
        );
            
            

    }catch(error){
        console.log(error)
    }
}
module.exports={createobj,getobject}