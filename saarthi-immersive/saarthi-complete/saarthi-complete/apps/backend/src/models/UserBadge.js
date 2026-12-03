import mongoose from 'mongoose';

const UserBadgeSchema=new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 badge:{type:mongoose.Schema.Types.ObjectId,ref:'TravelBadge',required:true},
 sourceType:{type:String,enum:['visit','group','milestone','admin'],required:true},
 sourceId:{type:mongoose.Schema.Types.ObjectId},
 awardedAt:{type:Date,default:Date.now}
},{timestamps:true});
UserBadgeSchema.index({user:1,badge:1},{unique:true});
export default mongoose.model('UserBadge',UserBadgeSchema);
