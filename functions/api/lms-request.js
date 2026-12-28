import {db,json,guard,body,clean,validWhatsapp,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"lms",5); if(g) return g;
  try{
    const b=await body(request);
    const whatsapp=clean(b.whatsapp,20), course=clean(b.course_code,20).toUpperCase(),
          type=["guidance","project","assignment-help"].includes(b.request_type)?b.request_type:"guidance",
          details=clean(b.details,2000);
    if(!validWhatsapp(whatsapp)) return json({ok:false,error:"WhatsApp number 03xxxxxxxxx format mein likhein"},400);
    await db(env).execute("INSERT INTO lms_requests (whatsapp,course_code,request_type,details) VALUES (?,?,?,?)",
      [whatsapp,course||null,type,details||null]);
    return json({ok:true,message:"Request mil gayi. Guidance ke liye WhatsApp 03078757000 par bhi message kar dein"});
  }catch(e){ return fail(e); }
}
