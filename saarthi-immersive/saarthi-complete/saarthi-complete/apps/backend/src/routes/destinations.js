import {Router} from 'express';import Destination from '../models/Destination.js';import {requireAuth,allowRoles} from '../middleware/auth.js';
const r=Router();
r.get('/',async(req,res,next)=>{try{const filter={isPublished:true};if(req.query.state)filter.stateOrUT=req.query.state;if(req.query.emotion)filter.emotions=req.query.emotion;res.json(await Destination.find(filter).sort({featured:-1,name:1}).limit(100))}catch(e){next(e)}});
r.get('/:slug',async(req,res,next)=>{try{const item=await Destination.findOne({slug:req.params.slug,isPublished:true});if(!item)return res.status(404).json({message:'Destination not found'});res.json(item)}catch(e){next(e)}});
r.post('/',requireAuth,allowRoles('admin'),async(req,res,next)=>{try{const item=await Destination.create(req.body);res.status(201).json(item)}catch(e){next(e)}});
r.patch('/:id',requireAuth,allowRoles('admin'),async(req,res,next)=>{try{const item=await Destination.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Destination not found'});res.json(item)}catch(e){next(e)}});
r.delete('/:id',requireAuth,allowRoles('admin'),async(req,res,next)=>{try{const item=await Destination.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Destination not found'});res.json({ok:true})}catch(e){next(e)}});
export default r;
