import mongoose from 'mongoose';
const ItemSchema=new mongoose.Schema({product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},name:String,price:Number,qty:Number,image:String},{_id:false});
const OrderSchema=new mongoose.Schema({customer:{name:String,phone:String,email:String,address:String,city:String,state:String,pincode:String},items:[ItemSchema],subtotal:Number,discount:{type:Number,default:0},total:Number,promoCode:String,paymentMethod:{type:String,enum:['COD','Razorpay'],default:'COD'},paymentStatus:{type:String,default:'Pending'},orderStatus:{type:String,enum:['Pending','Confirmed','Shipped','Delivered','Cancelled'],default:'Pending'},razorpayOrderId:String,razorpayPaymentId:String},{timestamps:true});
export default mongoose.models.Order||mongoose.model('Order',OrderSchema);
