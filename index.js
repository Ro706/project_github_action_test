import express from 'express'

const app = express()
const PORT = process.env.PORT ?? 8080

app.get('/',(req,res)=>{
    return res.json({msg: "Hello from the server"})
})

app.listen(PORT,()=>{
    console.log(`server is up and running on PORT 127.0.0.1/${PORT}`);
})