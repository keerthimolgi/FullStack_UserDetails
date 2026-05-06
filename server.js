import express from "express";
import mongoose from "mongoose";
import cors from 'cors';

const app=express();
const PORT=5000;
app.use(cors());
app.use(express.json());

await mongoose.connect("mongodb://localhost:27017/crud");

const userSchema = new mongoose.Schema({
  id:Number,
  name:String,
  email:String
});

const User=new mongoose.model("User",userSchema);

app.post("/users",async(req,res)=>{
  const {id,name,email}=req.body;
  try{
    const user=new User({id,name,email});
    await user.save();
    res.json({message:"user created successfully"});
  }catch(err){
    res.status(500).json({error:err.message});
  }
});

app.get("/users",async(req,res)=>{
  try{
    const user=await User.find({},{_id:0, __v:0});
    if(!user){
      res.status(404).json({messsage:"No data found"});
    }
    res.json(user);
  }catch(err){
    res.status(500).json({error:err.message});
  }
});

app.get("/users/:id",async(req,res)=>{
  const id=parseInt(req.params.id);
  try{
    const user=await User.findOne({id:id},{_id:0,__v:0});
    if(!user){
      return res.status(404).json({message:"user not found"});
    }
    res.json(user);
  }catch(err){
    res.status(500).json({error:err.message});
  }
});

app.put("/users/:id",async(req,res)=>{
  try{
    const result=await User.updateOne(
    { id:parseInt(req.params.id) },
    { $set:{name:req.body.name} }
    );
    if(result.matchedCount===0){
      return res.status(404).json({message:"User not found"});
    }
    res.json({message:"user updated"});
  }catch(err){
  res.status(500).json({error:err.message});
  }
});

app.delete("/users/:id",async(req,res)=>{
  try{
    const result=await User.deleteOne({id:req.params.id});
    if(result.deletedCount===0){
      return res.status(404).json({message:"user not found"});
    }
    res.json({message:"User deleted"});
  }catch(err){
    res.status(500).json({error:err.message});
  }
});

app.get("/",(req,res)=>{
  res.send("server is working..");
});

app.listen(PORT,()=>{
  console.log(`server is running on port : ${PORT}`);
});
