import mongoose from 'mongoose';
const FollowRequestSchema=new mongoose.Schema({from:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},to:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},status:{type:String,enum:['pending','accepted','rejected','cancelled'],default:'pending'},respondedAt:Date},{timestamps:true});
FollowRequestSchema.index({from:1,to:1,status:1},{unique:true,partialFilterExpression:{status:'pending'}});
export default mongoose.model('FollowRequest',FollowRequestSchema);
