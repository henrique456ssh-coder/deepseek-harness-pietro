const http=require('http');
const port=process.env.PORT||8080;
const server=http.createServer((req,res)=>{
  const opts={host:'127.0.0.1',port:3080,path:req.url,method:req.method,headers:{...req.headers,host:'127.0.0.1:3080'}};
  const up=http.request(opts,r=>{res.writeHead(r.statusCode,r.headers);r.pipe(res);});
  up.on('error',e=>{res.writeHead(502);res.end('harness starting');});
  req.pipe(up);
});
server.on('upgrade',(req,socket,head)=>{
  const net=require('net');
  const up=net.connect(3080,'127.0.0.1',()=>{
    let lines=[`${req.method} ${req.url} HTTP/1.1`];
    for(const [k,v] of Object.entries(req.headers)) lines.push(`${k}: ${k==='host'?'127.0.0.1:3080':v}`);
    up.write(lines.join('\r\n')+'\r\n\r\n'); if(head&&head.length)up.write(head);
    socket.pipe(up); up.pipe(socket);
  });
  up.on('error',()=>socket.destroy());
});
server.listen(port,'0.0.0.0',()=>console.log('proxy on',port));
