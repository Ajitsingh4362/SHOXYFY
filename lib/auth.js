import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
export const COOKIE_NAME='shoxyfy_admin_token';
export function signAdmin(){return jwt.sign({role:'admin',email:process.env.ADMIN_EMAIL},(process.env.JWT_SECRET||process.env.NEXTAUTH_SECRET||'shoxyfy_dev_secret_123'),{expiresIn:'7d'})}
export function verifyToken(token){try{return jwt.verify(token,(process.env.JWT_SECRET||process.env.NEXTAUTH_SECRET||'shoxyfy_dev_secret_123'))}catch(e){return null}}
export function requireAdmin(){const token=cookies().get(COOKIE_NAME)?.value; const data=token&&verifyToken(token); if(!data?.role) throw new Error('Unauthorized'); return data;}
