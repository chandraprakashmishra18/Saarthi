import mongoose from 'mongoose';

const TripHighlightSchema=new mongoose.Schema({
 owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 title:{type:String,required:true,trim:true,maxlength:80},
 destinationSlug:{type:String,trim:true,lowercase:true,maxlength:100,default:''},
 coverMediaUrl:{type:String,default:''},
 stories:[{type:mongoose.Schema.Types.ObjectId,ref:'Post'}]
},{timestamps:true});
TripHighlightSchema.index({owner:1,updatedAt:-1});
export default mongoose.model('TripHighlight',TripHighlightSchema);
