import {db,json,guard,requireAdmin,fail} from "./_lib.js";
export async function onRequestGet({request,env}){
  const g=guard(request,"admin",30); if(g) return g;
  try{
    if(!(await requireAdmin(request,env))) return json({ok:false,error:"Unauthorized"},401);
    const conn=db(env);
    const [payments,lms,contact,logs]=await Promise.all([
      conn.execute("SELECT id,whatsapp,plan,amount_pkr,reference,status,created_at FROM payments ORDER BY id DESC LIMIT 50"),
      conn.execute("SELECT id,whatsapp,course_code,request_type,status,created_at FROM lms_requests ORDER BY id DESC LIMIT 50"),
      conn.execute("SELECT id,name,whatsapp,message,status,created_at FROM contact_messages ORDER BY id DESC LIMIT 50"),
      conn.execute("SELECT id,action,detail,created_at FROM admin_logs ORDER BY id DESC LIMIT 50"),
    ]);
    return json({ok:true,payments,lms_requests:lms,contact_messages:contact,admin_logs:logs});
  }catch(e){ return fail(e); }
}
