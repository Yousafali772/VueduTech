import {db,json,guard,body,clean,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"pro-verify",20); if(g) return g;
  try{
    const b=await body(request);
    const code=clean(b.code,40).toUpperCase();
    if(!code) return json({ok:false,error:"Code likhein"},400);
    const rows=await db(env).execute("SELECT id FROM pro_codes WHERE code=? AND status='active' LIMIT 1",[code]);
    return json({ok:Array.isArray(rows)&&rows.length>0});
  }catch(e){ return fail(e); }
}
