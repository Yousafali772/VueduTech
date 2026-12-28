import {db,json,guard,body,clean,validWhatsapp,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"payment",5); if(g) return g;
  try{
    const b=await body(request);
    const whatsapp=clean(b.whatsapp,20), reference=clean(b.reference,80),
          plan=b.plan==="lms_support"?"lms_support":"pro",
          amount=plan==="pro"?1000:4500;
    if(!validWhatsapp(whatsapp)) return json({ok:false,error:"WhatsApp number 03xxxxxxxxx format mein likhein"},400);
    if(reference.length<4) return json({ok:false,error:"Easypaisa transaction ID likhein"},400);
    await db(env).execute(
      "INSERT INTO payments (whatsapp,plan,amount_pkr,method,reference,status) VALUES (?,?,?,'easypaisa',?,'pending')",
      [whatsapp,plan,amount,reference]);
    return json({ok:true,message:"Payment record save ho gaya. Screenshot WhatsApp 03078757000 par bhejein, verify honay par Pro code mil jayega."});
  }catch(e){ return fail(e); }
}
