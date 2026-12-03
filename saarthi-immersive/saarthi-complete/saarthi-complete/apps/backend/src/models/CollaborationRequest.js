import mongoose from 'mongoose';

const CollaborationRequestSchema=new mongoose.Schema({
 from:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 to:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 itinerary:{type:mongoose.Schema.Types.ObjectId,ref:'Itinerary'},
 message:{type:String,maxlength:500,default:''},
 status:{type:String,enum:['pending','accepted','rejected','cancelled'],default:'pending',index:true},
 respondedAt:Date
},{timestamps:true});
CollaborationRequestSchema.index({from:1,to:1,status:1});
export default mongoose.model('CollaborationRequest',CollaborationRequestSchema);
