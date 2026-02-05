const express =require("express")
const router=express.Router();
const procon=require("../control/objcon")
const model=require("../models/Obj")
router.post("/add-pro", procon.createobj)
router.get("/getobj", procon.getobject)
module.exports = router