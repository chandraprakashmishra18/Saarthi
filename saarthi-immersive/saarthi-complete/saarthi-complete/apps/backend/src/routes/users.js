import {Router} from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Post from '../models/Post.js';
import {requireAuth} from '../middleware/auth.js';

const r=Router();
r.post('/:id/follow',requireAuth,async(req,res,next)=>{try{
  if(!mongoose.isValidObjectId(req.params.id))return res.status(404).json({message:'Traveller not found.'});
  if(req.params.id===req.user.sub)return res.status(400).json({message:'You cannot follow your own profile.'});
  const [user,target]=await Promise.all([User.findById(req.user.sub),User.findById(req.params.id)]);
  if(!target)return res.status(404).json({message:'Traveller not found.'});
  const following=user.following||[],has=following.some(id=>id.toString()===target.id);
  user.following=has?following.filter(id=>id.toString()!==target.id):[...following,target._id];
  await user.save();
  res.json({following:!has,followers:await User.countDocuments({following:target._id})});
}catch(e){next(e)}});
r.get('/:id/following',requireAuth,async(req,res,next)=>{try{
  const user=await User.findById(req.user.sub).select('following');
  res.json({following:(user?.following||[]).some(id=>id.toString()===req.params.id)});
}catch(e){next(e)}});
r.get('/:id',async(req,res,next)=>{try{
  const user=await User.findById(req.params.id).select('name avatarUrl bio homeBase preferences.interests createdAt');
  if(!user)return res.status(404).json({message:'Traveller profile not found.'});
  const posts=await Post.find({author:user._id}).sort({createdAt:-1}).limit(20).select('caption location likes mediaUrl mediaType tags createdAt');
  const followers=await User.countDocuments({following:user._id});
  res.json({user:{id:user.id,name:user.name,avatarUrl:user.avatarUrl,bio:user.bio,homeBase:user.homeBase,interests:user.preferences?.interests||[],followers},posts});
}catch(e){next(e)}});
export default r;
