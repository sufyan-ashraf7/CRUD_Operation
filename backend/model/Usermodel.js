import mongoose ,{Schema} from "mongoose";


const userModel=new Schema({
    name:{type:String},
email:{type:String},
phoneNo:{type:Number}
},{timestamps:true})

const User=mongoose.model("Users",userModel)
export default User


const userfeild=new Schema({
    name:{type:String},
    price:{type:Number},
    contity:{type:Number},
    discription:{type:String}
},{timestamps:true})

export const Product=mongoose.model("productG",userfeild)


