
const express= require('express')
const dotenv=require('dotenv')
dotenv.config()

const connectDB=require('./config/db')
connectDB()
const app= express()
const PORT=process.env.PORT || 5000
app.use(express.json())
app.get('/',(req,res)=>{
    
    res.send("server is connected")
})
app.post('/apl',(req,res)=>{
    res.json({
        'message':req.body,
        "name":req.body.name,
        'status':200,
        'success':true

    })
    res.send(req.body)
    console.log(req.body)

})
app.get('/apl',(req,res)=>{
    res.json({
        "message":"get request",
        "status":200,
        "success":true
    })
    res.send("get request")
})
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})