import {db,json,guard,body,requireAdmin,randomToken,logAdmin,fail} from "./_lib.js";
export async function onRequestPost({request,env}){
  const g=guard(request,"admin-approve",20); if(g) return g;
  try{
    if(!(await requireAdmin(request,env))) return json({ok:false,error:"Unauthorized"},401);
    const b=await body(request);
    const paymentId=Number(b.payment_id), action=b.action==="reject"?"reject":"approve";
    if(!paymentId) return json({ok:false,error:"payment_id chahiye"},400);
    const conn=db(env);
    const rows=await conn.execute("SELECT id,whatsapp,plan,status FROM payments WHERE id=? LIMIT 1",[paymentId]);
    const payment=Array.isArray(rows)?rows[0]:null;
    if(!payment) return json({ok:false,error:"Payment nahi mili"},404);
    if(payment.status!=="pending") return json({ok:false,error:"Yeh payment pehle se "+payment.status+" hai"},409);
    if(action==="reject"){
      await conn.execute("UPDATE payments SET status='rejected' WHERE id=?",[paymentId]);
      await logAdmin(env,"payment_reject","payment "+paymentId);
      return json({ok:true,status:"rejected"});
    }
    await conn.execute("UPDATE payments SET status='approved',verified_at=CURRENT_TIMESTAMP WHERE id=?",[paymentId]);
    let code=null;
    if(payment.plan==="pro"){
      code="VU-PRO-"+randomToken(3).toUpperCase()+"-"+randomToken(3).toUpperCase();
      await conn.execute("INSERT INTO pro_codes (code,payment_id,whatsapp,status) VALUES (?,?,?,'active')",[code,paymentId,payment.whatsapp]);
    }
    await logAdmin(env,"payment_approve","payment "+paymentId+" plan "+payment.plan);
    return json({ok:true,whatsapp:payment.whatsapp,plan:payment.plan,pro_code:code});
  }catch(e){ return fail(e); }
}
