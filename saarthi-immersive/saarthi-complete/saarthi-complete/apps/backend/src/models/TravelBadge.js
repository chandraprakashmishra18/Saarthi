import mongoose from 'mongoose';

const TravelBadgeSchema=new mongoose.Schema({
 key:{type:String,required:true,unique:true,trim:true},
 name:{type:String,required:true,trim:true,maxlength:80},
 description:{type:String,required:true,maxlength:300},
 category:{type:String,enum:['destination','community','adventure','storytelling','milestone'],required:true},
 icon:{type:String,default:'compass'},
 criteria:{type:String,required:true,maxlength:300},
 rarity:{type:String,enum:['common','uncommon','rare','legendary'],default:'common'},
 points:{type:Number,min:0,default:10},
 active:{type:Boolean,default:true},
 destinationSlug:{type:String,default:''}
},{timestamps:true});

export default mongoose.model('TravelBadge',TravelBadgeSchema);
