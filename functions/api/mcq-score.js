import {db,json,guard,body,clean,sessionUser,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"mcq",30); if(g) return g;
  try{
    const user=await sessionUser(request,env);
    if(!user) return json({ok:false,error:"Score save karne ke liye login karein"},401);
    const b=await body(request);
    const subject=clean(b.subject,40).toUpperCase(), score=Number(b.score), total=Number(b.total);
    if(!subject||!(total>0)||score<0||score>total) return json({ok:false,error:"Score sahi bhejein"},400);
    await db(env).execute("INSERT INTO mcq_scores (user_id,subject,score,total) VALUES (?,?,?,?)",[user.id,subject,score,total]);
    return json({ok:true});
  }catch(e){ return fail(e); }
}
export async function onRequestGet({request,env}){
  const g=guard(request,"mcq-get",30); if(g) return g;
  try{
    const user=await sessionUser(request,env);
    if(!user) return json({ok:false,error:"Login karein"},401);
    const rows=await db(env).execute("SELECT subject,score,total,created_at FROM mcq_scores WHERE user_id=? ORDER BY id DESC LIMIT 50",[user.id]);
    return json({ok:true,scores:rows});
  }catch(e){ return fail(e); }
}
