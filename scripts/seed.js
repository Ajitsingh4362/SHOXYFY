const mongoose=require('mongoose');require('dotenv').config({path:'.env.local'});
const ProductSchema=new mongoose.Schema({name:String,slug:{type:String,unique:true},category:String,price:Number,salePrice:Number,stock:Number,description:String,images:[String],isFeatured:Boolean,isBestSeller:Boolean},{timestamps:true});
const Product=mongoose.models.Product||mongoose.model('Product',ProductSchema);
const products=[
{name:'Cute Teddy Bear Gift',slug:'cute-teddy-bear-gift',category:'Toys',price:799,salePrice:549,stock:24,description:'Soft premium teddy bear gift with cute finish. Perfect for birthday, surprise gifting and decoration.',images:['/cat-toys.svg'],isFeatured:true,isBestSeller:true},
{name:'Premium Star Keychain',slug:'premium-star-keychain',category:'Keychains',price:299,salePrice:179,stock:80,description:'Stylish star keychain with premium finish and smooth metal look.',images:['/cat-keys.svg'],isFeatured:true},
{name:'Birthday Gift Box',slug:'birthday-gift-box',category:'Gifts',price:1099,salePrice:799,stock:18,description:'Beautiful ready-to-gift combo pack for birthday, anniversary and surprise gifts.',images:['/cat-gifts.svg'],isFeatured:true,isBestSeller:true},
{name:'Style Accessory Pack',slug:'style-accessory-pack',category:'Accessories',price:599,salePrice:399,stock:50,description:'Trendy small lifestyle accessory set for daily styling and gifting.',images:['/cat-accessories.svg'],isFeatured:true},
{name:'Mini Car Toy',slug:'mini-car-toy',category:'Toys',price:499,salePrice:329,stock:35,description:'Premium mini car toy for kids and collectors with attractive look.',images:['/toy-bag.svg'],isBestSeller:true},
{name:'Couple Keychain Combo',slug:'couple-keychain-combo',category:'Keychains',price:399,salePrice:249,stock:42,description:'Cute couple keychain combo for gifting and daily use.',images:['/cat-keys.svg'],isBestSeller:true},
{name:'Kids Surprise Gift',slug:'kids-surprise-gift',category:'Kids',price:699,salePrice:499,stock:30,description:'A fun gift option for kids with premium packaging.',images:['/cat-toys.svg'],isFeatured:true},
{name:'Lifestyle Cute Charm',slug:'lifestyle-cute-charm',category:'Lifestyle',price:349,salePrice:229,stock:60,description:'Small cute charm accessory for bags, keys and decor.',images:['/toy-bag.svg'],isBestSeller:true}
];
(async()=>{if(!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing in .env.local');await mongoose.connect(process.env.MONGODB_URI);await Product.deleteMany({});await Product.insertMany(products);console.log('✅ Shoxyfy sample products seeded');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
