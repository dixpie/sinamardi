import {MongoClient} from 'mongodb';
let connection;
async function database(){
 if(!process.env.MONGODB_URI)throw Error('Missing database configuration');
 if(!connection)connection=new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:4000,maxPoolSize:10}).connect().catch(error=>{connection=undefined;throw error});
 return (await connection).db(process.env.MONGODB_DB||'sina_portfolio');
}
export async function POST(request){
 if(request.headers.get('origin') && request.headers.get('origin')!==new URL(request.url).origin)return new Response(null,{status:403});
 if(!request.headers.get('content-type')?.includes('application/json'))return new Response(null,{status:415});
 let data;
 try{
 const reader=request.body.getReader(), chunks=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>20000){await reader.cancel();return new Response(null,{status:413})}chunks.push(value)}
 data=JSON.parse(Buffer.concat(chunks).toString());
 }catch{return new Response(null,{status:400})}
 const fields=['name','email','message'];
 if(!fields.every(key=>typeof data?.[key]==='string'))return new Response(null,{status:422});
 const [name,email,message]=fields.map(key=>data[key].trim());
 if(!name||name.length>100||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||message.length<10||message.length>3000)return new Response(null,{status:422});
 try{const db=await database();await db.collection('inquiries').insertOne({name,email,message,createdAt:new Date(),status:'new'});return Response.json({received:true},{status:201})}
 catch{return Response.json({received:false},{status:503})}
}
