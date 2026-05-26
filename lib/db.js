import mongoose from 'mongoose';
const MONGODB_URI=process.env.MONGODB_URI;
let cached=global.mongooseCache || {conn:null,promise:null};
global.mongooseCache=cached;
export async function connectDB(){
 if(!MONGODB_URI) throw new Error('MONGODB_URI missing. Add it in .env.local');
 if(cached.conn) return cached.conn;
 if(!cached.promise){cached.promise=mongoose.connect(MONGODB_URI,{bufferCommands:false,serverSelectionTimeoutMS:5000}).then(m=>m)}
 cached.conn=await cached.promise;return cached.conn;
}
