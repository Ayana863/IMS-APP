const fs = require('fs')
const path = require('path')


const filePath = path.join(__dirname, '../Products/Product.json')



// 1 display all products
const getProduct = (req, res) => {
  const data = fs.readFileSync(filePath, 'utf-8')
  const ProductsData = JSON.parse(data)
  res.json(ProductsData)
}


//2 add Products
const addProduct = (req, res) => {
  const { productName, description, Stock } = req.body

  const data = fs.readFileSync(filePath, 'utf-8')
  const products = JSON.parse(data)

  //  generate next ID 
  const newId = products.length > 0
    ? products[products.length - 1].productId + 1
    : 1

  const newProduct = {
    productId: newId,
    productName,
    description,
    Stock
  }

  products.push(newProduct)

  // To save 
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2))

  res.status(201).json({
    message: "Product added successfully",
    product: newProduct
  })
}



//3 To delete products
const deleteProduct = (req, res) => {
  const id = Number(req.params.id)

  const data = fs.readFileSync(filePath, 'utf-8')
  const products = JSON.parse(data)

  const updatedProducts = products.filter(p => p.productId !== id)

  fs.writeFileSync(filePath, JSON.stringify(updatedProducts, null, 2))

  res.json({ message: "Product deleted successfully" })
}



// 4 Update product
const updateProduct = (req, res) => {


  const id = Number(req.params.id)
  const { description } = req.body

  const data = fs.readFileSync(filePath, 'utf-8')
  const products = JSON.parse(data)

  let productFound = false

  const updatedProducts = products.map(product => {
    if (product.productId === id) {
      productFound = true
      return { ...product, description }
    }
    return product
  })

  if (!productFound) {
    return res.status(404).json({ message: "Product not found" })
  }

  fs.writeFileSync(filePath, JSON.stringify(updatedProducts, null, 2))

  res.json({ message: "Product updated successfully" })
}



module.exports = { getProduct, addProduct, deleteProduct, updateProduct }