// VU Edu Tech backend security helpers. Credentials sirf Cloudflare env vars mein.
import { connect } from "@tidbcloud/serverless";
export function db(env){
  if(!env.TIDB_HOST||!env.TIDB_USER||!env.TIDB_PASSWORD) throw new Error("DB_NOT_CONFIGURED");
  return connect({host:env.TIDB_HOST,username:env.TIDB_USER,password:env.TIDB_PASSWORD,database:env.TIDB_DATABASE||"vuedutech"});
}
export function json(data,status=200,extra={}){
  return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json","cache-control":"no-store","x-content-type-options":"nosniff",...extra}});
}
export function corsOk(request){
  const o=request.headers.get("origin");
  return !o||o==="https://vuedutech.com"||o==="https://www.vuedutech.com";
}
const hits=new Map();
export function rateLimit(request,key,limit=10,windowMs=60000){
  const ip=request.headers.get("cf-connecting-ip")||"unknown";
  const k=key+":"+ip, now=Date.now();
  const arr=(hits.get(k)||[]).filter(t=>now-t<windowMs);
  arr.push(now); hits.set(k,arr);
  return arr.length<=limit;
}
export async function body(request){
  const t=await request.text();
  if(t.length>20000) throw new Error("TOO_LARGE");
  return JSON.parse(t||"{}");
}
export const clean=(v,max=200)=>String(v??"").trim().slice(0,max);
export const validWhatsapp=v=>/^03\d{9}$/.test(v);
export const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const enc=new TextEncoder();
export async function sha256Hex(text){
  const buf=await crypto.subtle.digest("SHA-256",enc.encode(text));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
export async function hashPassword(password,saltHex){
  const salt=saltHex?Uint8Array.from(saltHex.match(/../g).map(h=>parseInt(h,16))):crypto.getRandomValues(new Uint8Array(16));
  const key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]);
  const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:100000,hash:"SHA-256"},key,256);
  const hex=a=>[...new Uint8Array(a)].map(b=>b.toString(16).padStart(2,"0")).join("");
  return {hash:hex(bits),salt:hex(salt)};
}
export function timingSafeEqual(a,b){
  if(a.length!==b.length) return false;
  let r=0; for(let i=0;i<a.length;i++) r|=a.charCodeAt(i)^b.charCodeAt(i);
  return r===0;
}
export function randomToken(bytes=32){
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map(b=>b.toString(16).padStart(2,"0")).join("");
}
export async function requireAdmin(request,env){
  const t=request.headers.get("x-admin-token")||"";
  if(!env.ADMIN_TOKEN||!timingSafeEqual(t,env.ADMIN_TOKEN)) return false;
  return true;
}
export async function logAdmin(env,action,detail){
  try{ await db(env).execute("INSERT INTO admin_logs (action,detail) VALUES (?,?)",[clean(action,80),clean(detail,500)]); }catch(e){}
}
export function guard(request,key,limit){
  if(!corsOk(request)) return json({ok:false,error:"Forbidden origin"},403);
  if(!rateLimit(request,key,limit)) return json({ok:false,error:"Bohat zyada requests, thodi dair baad try karein"},429);
  return null;
}
export function fail(e){
  if(e.message==="DB_NOT_CONFIGURED") return json({ok:false,error:"Backend abhi setup ho raha hai, WhatsApp par rabta karein 03078757000"},503);
  if(e.message==="TOO_LARGE") return json({ok:false,error:"Request bohat bari hai"},413);
  return json({ok:false,error:"Server error, dobara try karein"},500);
}
export async function sessionUser(request,env){
  const cookie=request.headers.get("cookie")||"";
  const m=cookie.match(/vu_session=([a-f0-9]{64})/);
  if(!m) return null;
  const hash=await sha256Hex(m[1]);
  const rows=await db(env).execute(
    "SELECT u.id,u.name,u.whatsapp,u.email FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>CURRENT_TIMESTAMP LIMIT 1",[hash]);
  return Array.isArray(rows)&&rows[0]?rows[0]:null;
}
