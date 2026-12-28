import {db,json,guard,body,clean,hashPassword,timingSafeEqual,randomToken,sha256Hex,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"login",10); if(g) return g;
  try{
    const b=await body(request);
    const whatsapp=clean(b.whatsapp,20), password=String(b.password||"");
    const rows=await db(env).execute("SELECT id,name,password_hash,password_salt FROM users WHERE whatsapp=? LIMIT 1",[whatsapp]);
    const user=Array.isArray(rows)?rows[0]:null;
    if(!user||!user.password_hash) return json({ok:false,error:"Number ya password ghalat hai"},401);
    const {hash}=await hashPassword(password,user.password_salt);
    if(!timingSafeEqual(hash,user.password_hash)) return json({ok:false,error:"Number ya password ghalat hai"},401);
    const token=randomToken(32), tokenHash=await sha256Hex(token);
    await db(env).execute("INSERT INTO sessions (user_id,token_hash,expires_at) VALUES (?,?,DATE_ADD(CURRENT_TIMESTAMP,INTERVAL 30 DAY))",[user.id,tokenHash]);
    return json({ok:true,name:user.name},200,{"set-cookie":`vu_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000`});
  }catch(e){ return fail(e); }
}
