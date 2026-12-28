import {json,guard,sessionUser,fail} from "./_lib.js";
export async function onRequestGet({request,env}){
  const g=guard(request,"me",60); if(g) return g;
  try{
    const user=await sessionUser(request,env);
    if(!user) return json({ok:false,error:"Login nahi hai"},401);
    return json({ok:true,user});
  }catch(e){ return fail(e); }
}
