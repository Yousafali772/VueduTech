import {db,json,guard,body,clean,validWhatsapp,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"contact",5); if(g) return g;
  try{
    const b=await body(request);
    const name=clean(b.name,120), whatsapp=clean(b.whatsapp,20), message=clean(b.message,2000);
    if(name.length<2||message.length<5) return json({ok:false,error:"Naam aur message likhein"},400);
    if(whatsapp&&!validWhatsapp(whatsapp)) return json({ok:false,error:"WhatsApp number sahi likhein"},400);
    await db(env).execute("INSERT INTO contact_messages (name,whatsapp,message) VALUES (?,?,?)",[name,whatsapp||null,message]);
    return json({ok:true,message:"Message mil gaya, jald jawab milega"});
  }catch(e){ return fail(e); }
}
