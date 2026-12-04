import mongoose from 'mongoose';
const StopSchema=new mongoose.Schema({title:{type:String,required:true},location:String,notes:String,day:{type:Number,default:1},order:{type:Number,default:0}});
const ItinerarySchema=new mongoose.Schema({
 owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 title:{type:String,required:true,maxlength:120},destination:{type:String,required:true},
 startDate:Date,endDate:Date,budget:{type:Number,min:0,default:0},estimatedCost:{type:Number,min:0,default:0},travelers:{type:Number,min:1,max:20,default:1},visibility:{type:String,enum:['private','public'],default:'private'},
 collaborators:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],stops:[StopSchema]
},{timestamps:true});
ItinerarySchema.index({owner:1,updatedAt:-1});
export default mongoose.model('Itinerary',ItinerarySchema);
