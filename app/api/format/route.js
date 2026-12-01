import * as prettier from 'prettier';
import * as java from 'prettier-plugin-java';
export const runtime='nodejs';
export async function POST(req){try{const {code}=await req.json();if(typeof code!=='string'||code.length>12000)return Response.json({error:'Invalid source'},{status:400});return Response.json({code:await prettier.format(code,{parser:'java',plugins:[java.default||java],tabWidth:4,printWidth:100})})}catch{return Response.json({error:'Unable to format Java. Check syntax and complete unfinished statements.'},{status:400})}}
