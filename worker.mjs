export default {async fetch(request,env){
 const url=new URL(request.url)
 const headers={'Cache-Control':'private, no-store'}
 if(url.pathname==='/api/progress'){
   const user=request.headers.get('oai-authenticated-user-id')
   if(!user)return new Response(null,{status:401})
   const key='progress/'+encodeURIComponent(user)+'.json'
   if(request.method==='GET'){
     const obj=await env.BUCKET.get(key)
     return Response.json({data:obj?await obj.json():null,version:obj?.etag||''},{headers})
   }
   if(request.method!=='POST'||request.headers.get('content-type')!=='application/json')return new Response(null,{status:400})
   const {data,version}=await request.json()
   if(!data?.drafts||!data.solved||!Array.isArray(data.positions)||typeof version!=='string')return new Response(null,{status:400})
   const raw=JSON.stringify(data)
   if(raw.length>100000)return new Response(null,{status:413})
   const saved=await env.BUCKET.put(key,raw,{onlyIf:version?{etagMatches:version}:{etagDoesNotMatch:'*'}})
   return saved?Response.json({version:saved.etag},{headers}):new Response(null,{status:409})
 }
 const file=assets[url.pathname==='/'?'/index.html':url.pathname]
 if(!Array.isArray(file))return new Response(null,{status:404})
 return new Response(file[0],{headers:{...headers,'Content-Type':file[1]+'; charset=utf-8'}})
}}
