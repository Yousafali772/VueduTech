import {db,json,guard,body,clean,validWhatsapp,validEmail,hashPassword,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"signup",5); if(g) return g;
  try{
    const b=await body(request);
    const name=clean(b.name,120), whatsapp=clean(b.whatsapp,20), email=clean(b.email,160), password=String(b.password||"");
    if(name.length<2) return json({ok:false,error:"Naam likhein"},400);
    if(!validWhatsapp(whatsapp)) return json({ok:false,error:"WhatsApp number 03xxxxxxxxx format mein likhein"},400);
    if(email&&!validEmail(email)) return json({ok:false,error:"Email sahi likhein"},400);
    if(password.length<8) return json({ok:false,error:"Password kam az kam 8 characters ka ho"},400);
    const {hash,salt}=await hashPassword(password);
    await db(env).execute("INSERT INTO users (name,whatsapp,email,password_hash,password_salt) VALUES (?,?,?,?,?)",
      [name,whatsapp,email||null,hash,salt]);
    return json({ok:true,message:"Account ban gaya, ab login karein"});
  }catch(e){
    if(String(e.message).includes("Duplicate")) return json({ok:false,error:"Is WhatsApp number par account pehle se hai, login karein"},409);
    return fail(e);
  }
}
