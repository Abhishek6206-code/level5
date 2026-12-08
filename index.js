import express from "express"
import dotenv from "dotenv"

dotenv.config()

const port=process.env.PORT||5000
const app=express()

app.get("/",(req,res)=>{
    return res.json({message:"hello from second"})
})

app.listen(port, '0.0.0.0', () => {
    console.log(`server started on port ${port}`)
})