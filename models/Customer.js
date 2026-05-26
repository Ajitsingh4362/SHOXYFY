import mongoose from 'mongoose';
const CustomerSchema=new mongoose.Schema({name:String,phone:{type:String,index:true},email:String,address:String,city:String,state:String,pincode:String,totalOrders:{type:Number,default:0},totalSpent:{type:Number,default:0}},{timestamps:true});
export default mongoose.models.Customer||mongoose.model('Customer',CustomerSchema);
