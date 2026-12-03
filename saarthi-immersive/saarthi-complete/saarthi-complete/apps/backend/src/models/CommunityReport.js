import mongoose from 'mongoose';
const CommunityReportSchema=new mongoose.Schema({reporter:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},targetType:{type:String,enum:['user','post','group'],required:true},target:{type:mongoose.Schema.Types.ObjectId,required:true},reason:{type:String,enum:['spam','harassment','unsafe','misleading','other'],required:true},details:{type:String,maxlength:500,default:''},status:{type:String,enum:['open','reviewed','closed'],default:'open'}},{timestamps:true});
CommunityReportSchema.index({targetType:1,target:1,status:1});
export default mongoose.model('CommunityReport',CommunityReportSchema);
