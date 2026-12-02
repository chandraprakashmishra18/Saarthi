import mongoose from 'mongoose';
const MessageSchema=new mongoose.Schema({
 conversationId:{type:String,required:true,index:true},
 sender:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 text:{type:String,required:true,maxlength:2000}
},{timestamps:true});
MessageSchema.index({conversationId:1,createdAt:1});
export default mongoose.model('Message',MessageSchema);
