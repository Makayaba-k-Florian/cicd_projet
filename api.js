import express from "express";

const server = express()
const PORT = 3000

server.get('/',(req,res)=>{
    res.end("CI CD application");
})

server.listen(PORT,()=>{
    console.log(`Server start on http://localhost:${PORT}`);
})