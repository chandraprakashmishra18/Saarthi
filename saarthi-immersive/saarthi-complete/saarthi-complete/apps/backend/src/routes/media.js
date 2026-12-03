import express,{Router} from 'express';
import mongoose from 'mongoose';
import Media from '../models/Media.js';
import Post from '../models/Post.js';
import User from '../models/User.js';
import {requireAuth} from '../middleware/auth.js';

const r=Router();
const types=new Set(['image/jpeg','image/png','image/webp','video/mp4','video/webm']);
const maxBytes=8*1024*1024;

r.post('/',requireAuth,express.raw({type:'application/octet-stream',limit:'8mb'}),async(req,res,next)=>{
  try{
    const contentType=String(req.get('x-media-type')||'').split(';')[0].toLowerCase();
    const usage=String(req.get('x-media-usage')||'post').toLowerCase();
    if(!['post','avatar','cover'].includes(usage))return res.status(400).json({message:'Media usage is invalid.'});
    if(!types.has(contentType))return res.status(415).json({message:'Upload a JPG, PNG, WebP, MP4 or WebM file.'});
    if(usage!=='post'&&!contentType.startsWith('image/'))return res.status(415).json({message:'Profile photos and cover art must be images.'});
    const data=req.body;
    if(!Buffer.isBuffer(data)||data.length===0)return res.status(400).json({message:'Choose a file to upload.'});
    if(data.length>maxBytes)return res.status(413).json({message:'Files must be 8 MB or smaller.'});
    const signature=contentType==='image/jpeg'?data[0]===0xff&&data[1]===0xd8&&data[2]===0xff:
      contentType==='image/png'?data.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a])):
      contentType==='image/webp'?data.toString('ascii',0,4)==='RIFF'&&data.toString('ascii',8,12)==='WEBP':
      contentType==='video/mp4'?data.toString('ascii',4,8)==='ftyp':
      data.subarray(0,4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3]));
    if(!signature)return res.status(415).json({message:'The file content does not match its media type.'});
    const media=await Media.create({owner:req.user.sub,contentType,data,usage});
    if(usage==='avatar'||usage==='cover'){
      const field=usage==='avatar'?'avatarMedia':'coverMedia',urlField=usage==='avatar'?'avatarUrl':'coverUrl';
      const user=await User.findByIdAndUpdate(req.user.sub,{$set:{[field]:media._id,[urlField]:`/api/media/profile/${req.user.sub}/${usage}`}},{new:true}).select('avatarUrl coverUrl');
      return res.status(201).json({id:media.id,contentType:media.contentType,avatarUrl:user?.avatarUrl,coverUrl:user?.coverUrl});
    }
    res.status(201).json({id:media.id,contentType:media.contentType});
  }catch(error){next(error)}
});

r.get('/profile/:userId/:usage',async(req,res,next)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.userId)||!['avatar','cover'].includes(req.params.usage))return res.status(404).end();
    const field=req.params.usage==='avatar'?'avatarMedia':'coverMedia';
    const user=await User.findById(req.params.userId).select(field);
    if(!user?.[field])return res.status(404).end();
    const media=await Media.findOne({_id:user[field],owner:user._id,usage:req.params.usage}).select('contentType data');
    if(!media)return res.status(404).end();
    res.set('Content-Type',media.contentType).set('Cache-Control','public, max-age=300').send(media.data);
  }catch(error){next(error)}
});

r.get('/:id',async(req,res,next)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id))return res.status(404).end();
    const media=await Media.findById(req.params.id).select('contentType data');
    if(!media||!await Post.exists({mediaUrl:`/api/media/${media.id}`}))return res.status(404).end();
    res.set('Content-Type',media.contentType);
    res.set('Accept-Ranges','bytes');
    res.set('Cache-Control','public, max-age=3600');
    const range=req.headers.range;
    const match=range&&/^bytes=(\d*)-(\d*)$/.exec(range);
    if(match){
      const start=match[1]?Number(match[1]):0,end=match[2]?Math.min(Number(match[2]),media.data.length-1):media.data.length-1;
      if(start>end||start>=media.data.length)return res.status(416).set('Content-Range',`bytes */${media.data.length}`).end();
      res.status(206).set('Content-Range',`bytes ${start}-${end}/${media.data.length}`).set('Content-Length',String(end-start+1));
      return res.send(media.data.subarray(start,end+1));
    }
    res.set('Content-Length',String(media.data.length));
    res.send(media.data);
  }catch(error){next(error)}
});

export default r;
