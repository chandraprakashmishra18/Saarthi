import mongoose from 'mongoose';
const PostSchema=new mongoose.Schema({
 author:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 caption:{type:String,required:true,maxlength:2000},
 kind:{type:String,enum:['post','reel','story'],default:'post',index:true},
 expiresAt:{type:Date,default:null},isHighlighted:{type:Boolean,default:false},travelDate:Date,destinationSlug:{type:String,lowercase:true,trim:true,maxlength:100},
 mediaUrl:String,mediaType:{type:String,enum:['image','video','none'],default:'none'},
 location:String,tags:[String],likes:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],
 comments:[{author:{type:mongoose.Schema.Types.ObjectId,ref:'User'},text:{type:String,maxlength:500},createdAt:{type:Date,default:Date.now}}]
},{timestamps:true});
PostSchema.index({createdAt:-1}); PostSchema.index({location:1});
PostSchema.index({expiresAt:1},{expireAfterSeconds:0,partialFilterExpression:{kind:'story',isHighlighted:false}});
export default mongoose.model('Post',PostSchema);
