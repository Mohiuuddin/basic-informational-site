import http, { createServer } from 'http';
import fs from 'fs';


const server = http.createServer((req, res)=>{
  res.setHeader('Content-Type', 'text/html');

  let path = './views/';
  switch(req.url){
    case '/':
      path += 'index.html';
      res.statusCode = 200;
      break;
    case '/about':
      path += 'about.html';
      res.statusCode = 200;
      break;
    case '/contact-me': 
      path += 'contact-me.htmml';
      res.statusCode = 200;
      break;
    case '/contact':
      res.statusCode = 301;
      res.setHeader('location', '/contact-me');
      res.end();
      break;
    default: 
      path +='404.html';
      res.statusCode = 400;
      break;
  }

  fs.readFile(path, (err, data)=>{
    if(err){
      console.log(err);
    } else {
      res.end(data);
    }
  })

})

server.listen(3000, 'localhost');
