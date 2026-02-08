const express = require('express')
const mongoose = require('mongoose')
const Product = require('./models/product.model.js')
const productRoute = require('./routes/product.route.js')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/api/products', productRoute)

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})

app.get('/', (req, res) => {
    res.send("Hello from node api")
})

mongoose.connect("mongodb+srv://sthaajesh5_db_user:QjaTEA3j6qRWbX8w@backend.2ojz7m7.mongodb.net/?appName=backend")
    .then(() => {
        console.log("connected to database!")
    })
    .catch(() => {
        console.log("Connection failed!")
    })