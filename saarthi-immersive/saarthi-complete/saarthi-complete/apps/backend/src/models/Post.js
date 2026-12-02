import mongoose from 'mongoose';
const PostSchema=new mongoose.Schema({
 author:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 caption:{type:String,required:true,maxlength:2000},
 mediaUrl:String,mediaType:{type:String,enum:['image','video','none'],default:'none'},
 location:String,tags:[String],likes:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],
 comments:[{author:{type:mongoose.Schema.Types.ObjectId,ref:'User'},text:{type:String,maxlength:500},createdAt:{type:Date,default:Date.now}}]
},{timestamps:true});
PostSchema.index({createdAt:-1}); PostSchema.index({location:1});
export default mongoose.model('Post',PostSchema);
