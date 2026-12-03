import mongoose from 'mongoose';
const UserSchema=new mongoose.Schema({
 name:{type:String,required:true,trim:true,maxlength:80},
 email:{type:String,required:true,unique:true,lowercase:true,trim:true,index:true},
 passwordHash:{type:String,required:true,select:false},
 roles:{type:[String],enum:['traveler','creator','guide','provider','admin'],default:['traveler']},
 avatarUrl:String,coverUrl:String,avatarMedia:{type:mongoose.Schema.Types.ObjectId,ref:'Media'},coverMedia:{type:mongoose.Schema.Types.ObjectId,ref:'Media'},bio:{type:String,maxlength:500},homeBase:String,
 profileVisibility:{type:String,enum:['public','private'],default:'public'},
 blockedUsers:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],
 preferences:{interests:[String],travelPace:String,budgetRange:String},
 savedDestinations:{type:[String],default:[]},
 savedPosts:[{type:mongoose.Schema.Types.ObjectId,ref:'Post'}],
 following:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],
 visitedDestinations:{type:[String],default:[]},
 refreshTokenHash:{type:String,select:false},isVerified:{type:Boolean,default:false}
},{timestamps:true});
export default mongoose.model('User',UserSchema);
