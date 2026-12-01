// console.log('Start');

// // for(let i=0;i<5_000_000_000;i++){}

// setTimeout(()=>{
//     console.log("Hello world1...");
// },2000)

// setTimeout(()=>{
//     console.log("Hello world2..");
// },0)

// Promise.resolve().then(()=>{
//     console.log("Calling Promise");
// })

// async function greet() {
//     return "vishnu";
// }

// const name=greet();

// name.then((result)=>{
//     console.log(result);
// })


// console.log("End");

// // Modules -> os, fs, path, http

// // const os=require('os')
// // console.log(os);
// // console.log(os.freemem());
// // console.log(os.hostname());
// // console.log(os.arch());

// const fs=require('fs');
// fs.writeFile('Data.txt','Node js Content',(err,data)=>{
//     if(err) throw new err;
//     console.log("file is created..");
// })

// fs.readFile('Data.txt',(err,data)=>{
//     if(err) throw new  err;
//     console.log(data);
// })

// fs.appendFile('Data.txt',"\n Adding Express js",(err,data)=>{
//     if (err) throw new err;
//     console.log("Data updated");
// })

// fs.readFile('Data.txt',(err,data)=>{
//     if(err) throw new  err;
//     console.log(data);
// })

// fs.unlink('Data.txt',()=>{
//     console.log("File Deleted..");
// })

// const path=require('path')
// console.log(path);

// const http=require('http');

// const server=http.createServer((req,res)=>{
//     // console.log(req.url);
//     if(req.url==='/home'){
//         res.writeHead(200,{'content-type':'text/html'})
//         res.end("Welcome to Home Page");
//     }
//     else if(req.url === '/contact'){
//         res.end('<h1>Display Contact Page</h1>');
//     }
//     else if(req.url==='/products'){
//         res.writeHead(200,{'content-type':'application/json'})
//         const product=[{
//             prod_id:100,
//             prod_name:'Mobile'
//         },
//         {
//             prod_id:101,
//             prod_name:'Laptop'
//         }
//     ]
//         res.end(JSON.stringify(product));
//     }
//     else{
//         res.writeHead(404,{'content-type':'text/html'})
//         res.end("<h1>404 Error Page</h1>");
//     }
//     // res.end("The Node js Server is Running")
//     console.log("Hello Node js");
//     console.log("Hello Vishnu");
//     //npm install nodemon
// })

// server.listen(3000,()=>{
//     console.log(`Server is running on http://localhost:3000/`);
// })

const express=require('express')
const PORT=4000;
const server=express();

server.get('/home',(req,res)=>{
    res.status(200).send("Welcome to Home Page");
})

server.get('/about',(req,res)=>{
    res.status(200).send("<h1>Welcome to About Page</h1>")
})

const product=[{
            prod_id:100,
            prod_name:'Mobile'
        },
        {
            prod_id:101,
            prod_name:'Laptop'
        }
    ]

server.get('/products',(req,res)=>{
    res.status(200).json(product);
})

server.listen(PORT,()=>{
    console.log(`Server is Running on http://localhost:${PORT}/`);
})

