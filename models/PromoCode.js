import mongoose from 'mongoose';
const PromoCodeSchema=new mongoose.Schema({code:{type:String,required:true,unique:true,uppercase:true},type:{type:String,enum:['percentage','flat'],default:'percentage'},value:{type:Number,required:true},active:{type:Boolean,default:true},expiryDate:Date},{timestamps:true});
export default mongoose.models.PromoCode||mongoose.model('PromoCode',PromoCodeSchema);
