import {Router} from 'express';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import crypto from 'crypto';import User from '../models/User.js';import {requireAuth} from '../middleware/auth.js';
const r=Router();
const accessSecret=()=>process.env.JWT_ACCESS_SECRET||process.env.JWT_SECRET||'dev-access-secret-change-me';
const refreshSecret=()=>process.env.JWT_REFRESH_SECRET||process.env.JWT_SECRET||'dev-refresh-secret-change-me';
const makeAccess=u=>jwt.sign({sub:u.id,roles:u.roles,name:u.name},accessSecret(),{expiresIn:'15m'});
const makeRefresh=u=>jwt.sign({sub:u.id,nonce:crypto.randomUUID()},refreshSecret(),{expiresIn:'7d'});
const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/api/auth',maxAge:7*24*60*60*1000};
const publicUser=u=>({id:u.id,name:u.name,email:u.email,roles:u.roles,avatarUrl:u.avatarUrl,bio:u.bio,homeBase:u.homeBase,preferences:u.preferences,savedDestinations:u.savedDestinations||[],visitedDestinations:u.visitedDestinations||[]});
r.post('/register',async(req,res,next)=>{try{
 const {name,email,password}=req.body||{};if(typeof name!=='string'||!name.trim()||name.trim().length>80||typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email.trim())||typeof password!=='string'||password.length<8||password.length>128)return res.status(400).json({message:'Enter a name (up to 80 characters), valid email and password (8–128 characters).'});
 const normalized=email.toLowerCase().trim();if(await User.findOne({email:normalized}))return res.status(409).json({message:'Email already registered.'});
 const user=await User.create({name,email:normalized,passwordHash:await bcrypt.hash(password,12)});
 const accessToken=makeAccess(user),refreshToken=makeRefresh(user);user.refreshTokenHash=await bcrypt.hash(refreshToken,10);await user.save();
 res.cookie('saarthi_refresh',refreshToken,cookieOptions).status(201).json({user:publicUser(user),accessToken});
 }catch(e){if(e.code===11000)return res.status(409).json({message:'Email already registered.'});next(e)}});
r.post('/login',async(req,res,next)=>{try{
 const {email,password}=req.body;const user=await User.findOne({email:(email||'').toLowerCase().trim()}).select('+passwordHash +refreshTokenHash');
 if(!user||!await bcrypt.compare(password||'',user.passwordHash))return res.status(401).json({message:'Invalid email or password.'});
 const refreshToken=makeRefresh(user);user.refreshTokenHash=await bcrypt.hash(refreshToken,10);await user.save();
 res.cookie('saarthi_refresh',refreshToken,cookieOptions).json({user:publicUser(user),accessToken:makeAccess(user)});
 }catch(e){next(e)}});
r.post('/refresh',async(req,res,next)=>{try{
 const old=req.cookies?.saarthi_refresh;if(!old)return res.status(401).json({message:'Refresh session missing.'});
 let decoded;try{decoded=jwt.verify(old,refreshSecret())}catch{return res.status(401).json({message:'Refresh session expired.'})}
 const user=await User.findById(decoded.sub).select('+refreshTokenHash');if(!user||!user.refreshTokenHash||!await bcrypt.compare(old,user.refreshTokenHash))return res.status(401).json({message:'Refresh session revoked.'});
 const nextToken=makeRefresh(user);user.refreshTokenHash=await bcrypt.hash(nextToken,10);await user.save();res.cookie('saarthi_refresh',nextToken,cookieOptions).json({user:publicUser(user),accessToken:makeAccess(user)});
 }catch(e){next(e)}});
r.post('/logout',async(req,res,next)=>{try{const old=req.cookies?.saarthi_refresh;if(old){try{const d=jwt.verify(old,refreshSecret());await User.findByIdAndUpdate(d.sub,{$unset:{refreshTokenHash:1}})}catch{}}res.clearCookie('saarthi_refresh',{...cookieOptions,maxAge:undefined}).json({ok:true});}catch(e){next(e)}});
r.get('/me',requireAuth,async(req,res,next)=>{try{const u=await User.findById(req.user.sub);if(!u)return res.status(404).json({message:'Account not found.'});res.json({user:publicUser(u)});}catch(e){next(e)}});
r.patch('/profile',requireAuth,async(req,res,next)=>{try{const {name,bio,homeBase,interests,travelPace,budgetRange,visitedDestinations}=req.body||{};const updates={};if(name!==undefined){if(typeof name!=='string'||!name.trim()||name.trim().length>80)return res.status(400).json({message:'Name must be between 1 and 80 characters.'});updates.name=name.trim()}if(bio!==undefined){if(typeof bio!=='string'||bio.length>500)return res.status(400).json({message:'Bio must be 500 characters or fewer.'});updates.bio=bio.trim()}if(homeBase!==undefined){if(typeof homeBase!=='string'||homeBase.length>100)return res.status(400).json({message:'Home base must be 100 characters or fewer.'});updates.homeBase=homeBase.trim()}if(interests!==undefined){if(!Array.isArray(interests)||interests.length>20||interests.some(x=>typeof x!=='string'||x.length>40))return res.status(400).json({message:'Travel interests are invalid.'});updates['preferences.interests']=interests.map(x=>x.trim()).filter(Boolean)}if(visitedDestinations!==undefined){if(!Array.isArray(visitedDestinations)||visitedDestinations.length>50||visitedDestinations.some(x=>typeof x!=='string'||x.length>100))return res.status(400).json({message:'Visited destinations are invalid.'});updates.visitedDestinations=visitedDestinations.map(x=>x.trim()).filter(Boolean)}if(travelPace!==undefined)updates['preferences.travelPace']=String(travelPace).slice(0,40);if(budgetRange!==undefined)updates['preferences.budgetRange']=String(budgetRange).slice(0,40);const u=await User.findByIdAndUpdate(req.user.sub,{$set:updates},{new:true,runValidators:true});if(!u)return res.status(404).json({message:'Account not found.'});res.json({user:publicUser(u)})}catch(e){next(e)}});
r.post('/saved-destinations/:slug',requireAuth,async(req,res,next)=>{try{const slug=String(req.params.slug||'').trim().toLowerCase();if(!/^[a-z0-9-]{1,100}$/.test(slug))return res.status(400).json({message:'Invalid destination.'});const u=await User.findById(req.user.sub);if(!u)return res.status(404).json({message:'Account not found.'});const saved=u.savedDestinations||[];u.savedDestinations=saved.includes(slug)?saved.filter(x=>x!==slug):[...saved,slug];await u.save();res.json({savedDestinations:u.savedDestinations,saved:u.savedDestinations.includes(slug)})}catch(e){next(e)}});
export default r;
