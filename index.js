const express=require('express')
const path = require('path')
const productRouter=require('./Routes/ProductRouter')



const app=express()

app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))

app.use('/',productRouter)


app.listen(3000,()=>{
  console.log("server Started");
  
})