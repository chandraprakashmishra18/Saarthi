import express,{Router} from 'express';
import mongoose from 'mongoose';
import Media from '../models/Media.js';
import Post from '../models/Post.js';
import {requireAuth} from '../middleware/auth.js';

const r=Router();
const types=new Set(['image/jpeg','image/png','image/webp','video/mp4','video/webm']);
const maxBytes=8*1024*1024;

r.post('/',requireAuth,express.raw({type:'application/octet-stream',limit:'8mb'}),async(req,res,next)=>{
  try{
    const contentType=String(req.get('x-media-type')||'').split(';')[0].toLowerCase();
    if(!types.has(contentType))return res.status(415).json({message:'Upload a JPG, PNG, WebP, MP4 or WebM file.'});
    const data=req.body;
    if(!Buffer.isBuffer(data)||data.length===0)return res.status(400).json({message:'Choose a file to upload.'});
    if(data.length>maxBytes)return res.status(413).json({message:'Files must be 8 MB or smaller.'});
    const media=await Media.create({owner:req.user.sub,contentType,data});
    res.status(201).json({id:media.id,contentType:media.contentType});
  }catch(error){next(error)}
});

r.get('/:id',async(req,res,next)=>{
  try{
    if(!mongoose.isValidObjectId(req.params.id))return res.status(404).end();
    const media=await Media.findById(req.params.id).select('contentType data');
    if(!media||!await Post.exists({mediaUrl:`/api/media/${media.id}`}))return res.status(404).end();
    res.set('Content-Type',media.contentType);
    res.set('Content-Length',String(media.data.length));
    res.set('Cache-Control','public, max-age=3600');
    res.send(media.data);
  }catch(error){next(error)}
});

export default r;
