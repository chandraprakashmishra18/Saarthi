import {Router} from 'express';import Message from '../models/Message.js';import {requireAuth} from '../middleware/auth.js';
const r=Router();r.use(requireAuth);
r.get('/:conversationId',async(req,res,next)=>{try{res.json(await Message.find({conversationId:req.params.conversationId}).populate('sender','name').sort({createdAt:1}).limit(100))}catch(e){next(e)}});
export default r;
