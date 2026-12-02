import {Router} from 'express';import Itinerary from '../models/Itinerary.js';import {requireAuth} from '../middleware/auth.js';
const r=Router();r.use(requireAuth);
r.get('/',async(req,res,next)=>{try{res.json(await Itinerary.find({$or:[{owner:req.user.sub},{collaborators:req.user.sub},{visibility:'public'}]}).populate('owner','name').sort({updatedAt:-1}))}catch(e){next(e)}});
r.post('/',async(req,res,next)=>{try{const {title,destination,budget,startDate,endDate,stops=[]}=req.body;if(!title||!destination)return res.status(400).json({message:'Title and destination are required.'});const item=await Itinerary.create({owner:req.user.sub,title,destination,budget,startDate,endDate,stops});res.status(201).json(item)}catch(e){next(e)}});
r.patch('/:id',async(req,res,next)=>{try{const item=await Itinerary.findOne({_id:req.params.id,owner:req.user.sub});if(!item)return res.status(404).json({message:'Itinerary not found.'});for(const key of ['title','destination','budget','startDate','endDate','stops','visibility'])if(req.body[key]!==undefined)item[key]=req.body[key];await item.save();res.json(item)}catch(e){next(e)}});
r.delete('/:id',async(req,res,next)=>{try{const item=await Itinerary.findOneAndDelete({_id:req.params.id,owner:req.user.sub});if(!item)return res.status(404).json({message:'Itinerary not found.'});res.json({ok:true})}catch(e){next(e)}});
export default r;
