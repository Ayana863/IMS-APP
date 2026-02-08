const express=require('express')
const {getProduct,addProduct,deleteProduct,updateProduct}=require('../Controller/ProductController') 

const ProductRouter=express.Router()

// All routes
ProductRouter.get('/getProduct',getProduct)
ProductRouter.post('/addProduct',addProduct)
ProductRouter.delete('/deleteProduct/:id',deleteProduct)
ProductRouter.put('/updateProduct/:id',updateProduct)


module.exports=ProductRouter