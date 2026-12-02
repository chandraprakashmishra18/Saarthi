import 'dotenv/config';import express from 'express';import cors from 'cors';import helmet from 'helmet';import morgan from 'morgan';import rateLimit from 'express-rate-limit';import mongoose from 'mongoose';import http from 'http';import {Server} from 'socket.io';import cookieParser from 'cookie-parser';import jwt from 'jsonwebtoken';
import authRoutes from './routes/auth.js';import destinationRoutes from './routes/destinations.js';import postRoutes from './routes/posts.js';import itineraryRoutes from './routes/itineraries.js';import messageRoutes from './routes/messages.js';import Message from './models/Message.js';import {eventBus} from './utils/eventBus.js';
const app=express(),server=http.createServer(app);
const origin=process.env.CLIENT_ORIGIN||'http://localhost:5173';
eventBus.on('post:created',event=>console.log('Domain event: post created',event.postId));
const io=new Server(server,{cors:{origin,credentials:true}});
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));app.use(cors({origin,credentials:true}));app.use(express.json({limit:'1mb'}));app.use(cookieParser());app.use(morgan('dev'));
app.use('/api',rateLimit({windowMs:15*60*1000,limit:300}));
app.get('/api/health',(req,res)=>res.json({ok:true,service:'saarthi-api',database:mongoose.connection.readyState===1?'connected':'disconnected'}));
app.use('/api/auth',authRoutes);app.use('/api/destinations',destinationRoutes);app.use('/api/posts',postRoutes);app.use('/api/itineraries',itineraryRoutes);app.use('/api/messages',messageRoutes);
io.use((socket,next)=>{try{const token=socket.handshake.auth?.token;if(!token)return next(new Error('Authentication required'));socket.user=jwt.verify(token,process.env.JWT_ACCESS_SECRET||process.env.JWT_SECRET||'dev-access-secret-change-me');next()}catch{next(new Error('Invalid access token'))}});
io.on('connection',socket=>{
 socket.on('conversation:join',id=>{if(typeof id==='string'&&id.length<100)socket.join(id)});
 socket.on('message:send',async payload=>{try{const text=(payload?.text||'').trim(),conversationId=payload?.conversationId;if(!text||text.length>2000||typeof conversationId!=='string'||conversationId.length>100)return;const message=await Message.create({conversationId,sender:socket.user.sub,text});const populated=await message.populate('sender','name');io.to(conversationId).emit('message:new',populated)}catch(e){socket.emit('message:error',{message:'Message could not be sent.'})}});
});
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||'Internal server error'})});
const port=process.env.PORT||5000;
if(process.env.MONGODB_URI)mongoose.connect(process.env.MONGODB_URI).then(()=>console.log('MongoDB connected')).catch(e=>console.error('MongoDB connection failed:',e.message));
server.listen(port,()=>console.log(`Saarthi API listening on ${port}`));
