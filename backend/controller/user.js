import User from "../model/Usermodel.js"
import { Product } from "../model/Usermodel.js";
import mongoose from "mongoose";


export const createNewUser=async(req,res)=>{
    try{
        const{name, email,phoneNo}=req.body;
        const newUser=new User ({name, email,phoneNo});
        await newUser.save();
        res.status(201).json({success:true,message:"create user crearted successful",newUser})
           
    }
    catch(error){
        res.status(500).json({success:false,message:" not creted user ",error})
    }
}
export const getAllUser=async(req,res)=>{
    try{
        const user= await User.find();
        res.status(200).json({success:true,message:"get all user data ",user})
    }
    catch
        (error){
            res.status(500).json({success:false,message:"internal error ", error})
        }
    
}


export const createNewProduct=async(req,res)=>{
    try{
        const {name,price,contity,discription}=req.body;
        const newproduct=new Product({name,price,contity,discription});
        await newproduct.save();
        res.status(200).json({success:true,message:"your gun is post",newproduct})
    }
    catch(error){
        res.status(500).json({success:false,message:"internal error ",error})
    }
}


export const createAllGun=async(req,res)=>{
    try{
        const product=await Product.find();
        
        res.status(200).json({success:true,message:"gun all gun successfully",product})
    }
    catch(error){
res.status(500).json({success:false,message:"internal error found cheak your error",error})
    }
}




// updatecode
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, message: "Product updated successfully", updatedProduct });

  } catch (error) {
    
    res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
};




// userdeletecrud


export const deleted=async(req,res)=>{
  try {
    const userId=req.params.id;
    const deleted=await Product.findByIdAndDelete(userId)
    if(!deleted){
      return res .status(404).json({success:false,message:"user not found"});
    }
    res.status(200).json({success:true,message:"user deleted succesfully!!"});
  }
  catch(error){
res.status(500).json({success:false,message:"internal error" ,error})
  }
}




// chatgpt

export const getSingleGun = async (req, res) => {
  try {
    const gun = await Product.findById(req.params.id);
    if(!gun){
      return res.status(404).json({ message: "Not found" });
    }
    res.json(gun);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
