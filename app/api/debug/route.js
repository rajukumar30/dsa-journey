export const runtime='nodejs';
export async function POST(req){
 const url=process.env.JAVA_DEBUGGER_URL,token=process.env.JAVA_DEBUGGER_TOKEN;
 if(!url||!token)return Response.json({error:'Isolated Java debugger service is not configured.'},{status:503});
 try{
 const body=await req.json();
 if(!['start','stepOver','stepInto','stepOut','continue','stop'].includes(body.action))return Response.json({error:'Invalid action'},{status:400});
 if(body.action==='start'&&(typeof body.code!=='string'||body.code.length>12000||!/^d1-[0-7]$/.test(body.id)||!Array.isArray(body.input)||body.input.length>100||!body.input.every(v=>Number.isInteger(v)&&Math.abs(v)<=10000)||!Array.isArray(body.breakpoints)||body.breakpoints.length>100||!body.breakpoints.every(v=>Number.isInteger(v)&&v>0)))return Response.json({error:'Invalid debug input'},{status:400});
 if(body.action!=='start'&&(typeof body.session!=='string'||!/^[a-zA-Z0-9_-]{32,128}$/.test(body.session)))return Response.json({error:'Invalid session'},{status:400});
 const response=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000),cache:'no-store'});
 const result=await response.json();return Response.json(result,{status:response.status});
 }catch{return Response.json({error:'Debugger unavailable or timed out.'},{status:502})}
}
