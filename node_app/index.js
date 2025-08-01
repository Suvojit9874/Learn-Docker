const express= require('express')
const app=express()

app.get('/',(req,res)=>{
    res.json({message:"hello from docker"})
})

app.listen(4500,()=>console.log('server started at 4500'))