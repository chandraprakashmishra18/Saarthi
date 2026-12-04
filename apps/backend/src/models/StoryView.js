import mongoose from 'mongoose';
const StoryViewSchema=new mongoose.Schema({story:{type:mongoose.Schema.Types.ObjectId,ref:'Post',required:true},viewer:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},viewedAt:{type:Date,default:Date.now}},{timestamps:true});
StoryViewSchema.index({story:1,viewer:1},{unique:true});
export default mongoose.model('StoryView',StoryViewSchema);
