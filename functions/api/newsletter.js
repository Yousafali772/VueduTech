import {db,json,guard,body,clean,validWhatsapp,validEmail,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"newsletter",5); if(g) return g;
  try{
    const b=await body(request);
    const whatsapp=clean(b.whatsapp,20), email=clean(b.email,160);
    if(!validWhatsapp(whatsapp)&&!validEmail(email)) return json({ok:false,error:"WhatsApp number ya email likhein"},400);
    await db(env).execute("INSERT INTO newsletter_subscribers (whatsapp,email) VALUES (?,?) ON DUPLICATE KEY UPDATE status='active'",
      [validWhatsapp(whatsapp)?whatsapp:null,validEmail(email)?email:null]);
    return json({ok:true,message:"Subscribe ho gaya"});
  }catch(e){ return fail(e); }
}
