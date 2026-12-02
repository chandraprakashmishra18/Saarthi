import {Router} from 'express';
import User from '../models/User.js';
import Post from '../models/Post.js';

const r=Router();
r.get('/:id',async(req,res,next)=>{try{
  const user=await User.findById(req.params.id).select('name avatarUrl bio homeBase preferences.interests createdAt');
  if(!user)return res.status(404).json({message:'Traveller profile not found.'});
  const posts=await Post.find({author:user._id}).sort({createdAt:-1}).limit(20).select('caption location likes createdAt');
  res.json({user:{id:user.id,name:user.name,avatarUrl:user.avatarUrl,bio:user.bio,homeBase:user.homeBase,interests:user.preferences?.interests||[]},posts});
}catch(e){next(e)}});
export default r;
