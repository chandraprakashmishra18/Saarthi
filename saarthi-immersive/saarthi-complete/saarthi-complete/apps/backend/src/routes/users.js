import {Router} from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Post from '../models/Post.js';
import FollowRequest from '../models/FollowRequest.js';
import {requireAuth} from '../middleware/auth.js';

const r=Router();
const pageArgs=req=>({page:Math.max(1,Number(req.query.page)||1),limit:Math.min(30,Math.max(1,Number(req.query.limit)||12))});
const optionalAuth=(req,res,next)=>{const header=req.headers.authorization||'';if(header.startsWith('Bearer ')){try{req.optionalUser=jwt.verify(header.slice(7),process.env.JWT_ACCESS_SECRET||process.env.JWT_SECRET||'dev-access-secret-change-me')}catch{}}next()};
const publicFields='name avatarUrl bio homeBase profileVisibility preferences.interests preferences.travelPace preferences.budgetRange isVerified createdAt';

r.post('/:id/follow',requireAuth,async(req,res,next)=>{try{
 if(!mongoose.isValidObjectId(req.params.id))return res.status(404).json({message:'Traveller not found.'});
 if(req.params.id===req.user.sub)return res.status(400).json({message:'You cannot follow your own profile.'});
 const [user,target]=await Promise.all([User.findById(req.user.sub).select('following blockedUsers'),User.findById(req.params.id).select('profileVisibility blockedUsers')]);
 if(!target||user.blockedUsers?.some(id=>id.toString()===req.params.id)||target.blockedUsers?.some(id=>id.toString()===req.user.sub))return res.status(404).json({message:'Traveller not found.'});
 const following=user.following||[],has=following.some(id=>id.toString()===req.params.id);
 if(has){user.following=following.filter(id=>id.toString()!==req.params.id);await user.save();return res.json({following:false,requested:false,followers:await User.countDocuments({following:target._id})});}
 if(target.profileVisibility==='private'){
  const existing=await FollowRequest.findOne({from:req.user.sub,to:target._id,status:'pending'});
  if(existing){existing.status='cancelled';existing.respondedAt=new Date();await existing.save();return res.json({following:false,requested:false,cancelled:true});}
  try{await FollowRequest.create({from:req.user.sub,to:target._id});}catch(error){if(error.code===11000)return res.status(409).json({message:'A follow request is already pending.',requested:true});throw error;}
  return res.status(202).json({following:false,requested:true});
 }
 user.following=[...following,target._id];await user.save();
 res.json({following:true,requested:false,followers:await User.countDocuments({following:target._id})});
}catch(error){next(error)}});

r.get('/:id/following',requireAuth,async(req,res,next)=>{try{const user=await User.findById(req.user.sub).select('following');res.json({following:(user?.following||[]).some(id=>id.toString()===req.params.id)});}catch(error){next(error)}});
r.get('/:id/followers',requireAuth,async(req,res,next)=>{try{
 const target=await User.findById(req.params.id).select('_id profileVisibility');if(!target)return res.status(404).json({message:'Traveller not found.'});
 const viewer=req.user.sub,isOwner=viewer===target.id,isFollower=await User.exists({_id:viewer,following:target._id});if(target.profileVisibility==='private'&&!isOwner&&!isFollower)return res.status(403).json({message:'Follow this traveller to view their community.'});
 const {page,limit}=pageArgs(req),filter={following:target._id};const [total,items]=await Promise.all([User.countDocuments(filter),User.find(filter).select(publicFields).sort({name:1,_id:1}).skip((page-1)*limit).limit(limit).lean()]);
 res.json({items:items.map(user=>({id:String(user._id),name:user.name,avatarUrl:user.avatarUrl||'',bio:user.bio||'',homeBase:user.homeBase||'',interests:user.preferences?.interests||[],verified:user.isVerified})),page,limit,total,hasMore:page*limit<total});
}catch(error){next(error)}});
r.get('/:id/following-list',requireAuth,async(req,res,next)=>{try{
 const target=await User.findById(req.params.id).select('_id profileVisibility following');if(!target)return res.status(404).json({message:'Traveller not found.'});
 const viewer=req.user.sub,isOwner=viewer===target.id,isFollower=await User.exists({_id:viewer,following:target._id});if(target.profileVisibility==='private'&&!isOwner&&!isFollower)return res.status(403).json({message:'Follow this traveller to view their community.'});
 const {page,limit}=pageArgs(req),ids=target.following||[],total=ids.length,items=await User.find({_id:{$in:ids}}).select(publicFields).sort({name:1,_id:1}).skip((page-1)*limit).limit(limit).lean();
 res.json({items:items.map(user=>({id:String(user._id),name:user.name,avatarUrl:user.avatarUrl||'',bio:user.bio||'',homeBase:user.homeBase||'',interests:user.preferences?.interests||[],verified:user.isVerified})),page,limit,total,hasMore:page*limit<total});
}catch(error){next(error)}});

r.get('/:id',optionalAuth,async(req,res,next)=>{try{
 if(!mongoose.isValidObjectId(req.params.id))return res.status(404).json({message:'Traveller profile not found.'});
 const user=await User.findById(req.params.id).select(publicFields+' visitedDestinations following blockedUsers');if(!user)return res.status(404).json({message:'Traveller profile not found.'});
 const viewerId=req.optionalUser?.sub,isOwner=viewerId===user.id,isFollower=viewerId?Boolean(await User.exists({_id:viewerId,following:user._id})):false;
 const blocked=viewerId&&((user.blockedUsers||[]).some(id=>id.toString()===viewerId)||await User.exists({_id:viewerId,blockedUsers:user._id}));if(blocked)return res.status(404).json({message:'Traveller profile not found.'});
 const followers=await User.countDocuments({following:user._id}),following=user.following?.length||0;
 const profile={id:user.id,name:user.name,avatarUrl:user.avatarUrl||'',bio:user.bio||'',homeBase:user.homeBase||'',interests:user.preferences?.interests||[],travelStyle:user.preferences?.travelPace||'',budgetRange:user.preferences?.budgetRange||'',verified:user.isVerified,profileVisibility:user.profileVisibility||'public',followers,following};
 if(user.profileVisibility==='private'&&!isOwner&&!isFollower)return res.json({user:profile,posts:[],private:true,page:1,limit:12,total:0,hasMore:false});
 const {page,limit}=pageArgs(req),filter={author:user._id},[total,posts]=await Promise.all([Post.countDocuments(filter),Post.find(filter).populate('comments.author','name avatarUrl').sort({createdAt:-1}).skip((page-1)*limit).limit(limit).select('caption location likes mediaUrl mediaType tags createdAt').lean()]);profile.postsCount=total;
 res.json({user:profile,posts,private:false,page,limit,total,hasMore:page*limit<total});
}catch(error){next(error)}});

export default r;
