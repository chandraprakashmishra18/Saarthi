import mongoose from 'mongoose';

const MemberSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},role:{type:String,enum:['organizer','member'],default:'member'},status:{type:String,enum:['pending','accepted','rejected','left','removed'],default:'pending'},invitedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'},joinedAt:Date});
const SuggestionSchema=new mongoose.Schema({author:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},title:{type:String,required:true,maxlength:140},location:{type:String,maxlength:140},notes:{type:String,maxlength:500},votes:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],comments:[{author:{type:mongoose.Schema.Types.ObjectId,ref:'User'},text:{type:String,maxlength:500},createdAt:{type:Date,default:Date.now}}],createdAt:{type:Date,default:Date.now}});
const DiscussionSchema=new mongoose.Schema({author:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},text:{type:String,required:true,maxlength:1000},createdAt:{type:Date,default:Date.now}});
const TravelGroupSchema=new mongoose.Schema({
 name:{type:String,required:true,trim:true,maxlength:100},description:{type:String,maxlength:1000,default:''},destination:{type:String,required:true,trim:true,maxlength:120},
 startDate:Date,endDate:Date,budgetRange:{type:String,maxlength:80,default:''},maxMembers:{type:Number,min:2,max:20,default:8},interests:[{type:String,maxlength:40}],visibility:{type:String,enum:['public','private'],default:'public'},status:{type:String,enum:['planning','active','completed','cancelled'],default:'planning'},
 organizer:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},members:{type:[MemberSchema],default:[]},suggestions:{type:[SuggestionSchema],default:[]},discussion:{type:[DiscussionSchema],default:[]}
},{timestamps:true});
TravelGroupSchema.index({visibility:1,status:1,startDate:1});
export default mongoose.model('TravelGroup',TravelGroupSchema);
