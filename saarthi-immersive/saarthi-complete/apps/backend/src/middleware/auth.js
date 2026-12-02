import jwt from 'jsonwebtoken';
export function requireAuth(req,res,next){
 const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):null;
 if(!token)return res.status(401).json({message:'Authentication required.'});
 try{req.user=jwt.verify(token,process.env.JWT_ACCESS_SECRET||process.env.JWT_SECRET||'dev-access-secret-change-me');next();}
 catch{return res.status(401).json({message:'Access token is invalid or expired.'});}
}
export const allowRoles=(...roles)=>(req,res,next)=>{
 if(!req.user||!roles.some(role=>(req.user.roles||[]).includes(role)))return res.status(403).json({message:'You do not have permission for this action.'});
 next();
};
