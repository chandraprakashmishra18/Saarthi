import mongoose from 'mongoose';

const DestinationVisitSchema=new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 destinationSlug:{type:String,required:true,lowercase:true,trim:true,maxlength:100},
 destinationName:{type:String,required:true,trim:true,maxlength:120},
 completedAt:{type:Date,required:true},
 status:{type:String,enum:['pending','verified','rejected'],default:'pending',index:true},
 verifiedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
 verifiedAt:Date,
 verificationNote:{type:String,maxlength:300}
},{timestamps:true});
DestinationVisitSchema.index({user:1,destinationSlug:1,completedAt:1});
export default mongoose.model('DestinationVisit',DestinationVisitSchema);
