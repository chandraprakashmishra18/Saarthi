import mongoose from 'mongoose';
const DestinationSchema=new mongoose.Schema({
 name:{type:String,required:true,index:true},slug:{type:String,required:true,unique:true},
 stateOrUT:{type:String,required:true},country:{type:String,default:'India'},
 description:String,bestTimeToVisit:String,attractions:[String],experiences:[String],emotions:[String],tags:[String],heroMediaUrl:String,
 media:[{url:String,type:{type:String,enum:['image','video']},caption:String}],
 isPublished:{type:Boolean,default:false},featured:{type:Boolean,default:false}
},{timestamps:true});
export default mongoose.model('Destination',DestinationSchema);
