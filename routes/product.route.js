const express = require('express')
const Product = require('../models/product.model.js')
const router = express.Router()
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/product.controller.js')

router.get('/', getProducts)
router.put('/', createProduct)

router.get('/:id', getProduct)
router.put('/:id', updateProduct)

reouter.delete('/:id', deleteProduct)