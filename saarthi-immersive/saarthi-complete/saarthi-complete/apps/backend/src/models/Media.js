import mongoose from 'mongoose';

const MediaSchema=new mongoose.Schema({
 owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 contentType:{type:String,enum:['image/jpeg','image/png','image/webp','video/mp4','video/webm'],required:true},
 data:{type:Buffer,required:true},
 usage:{type:String,enum:['post','avatar','cover'],default:'post',index:true},
 post:{type:mongoose.Schema.Types.ObjectId,ref:'Post',default:null,index:true}
},{timestamps:true});

export default mongoose.model('Media',MediaSchema);
