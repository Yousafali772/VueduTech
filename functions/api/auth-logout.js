import {db,json,guard,sha256Hex,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"logout",20); if(g) return g;
  try{
    const m=(request.headers.get("cookie")||"").match(/vu_session=([a-f0-9]{64})/);
    if(m) await db(env).execute("DELETE FROM sessions WHERE token_hash=?",[await sha256Hex(m[1])]);
    return json({ok:true},200,{"set-cookie":"vu_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0"});
  }catch(e){ return fail(e); }
}
