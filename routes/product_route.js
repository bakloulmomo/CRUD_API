const express = require('express');
const product = require("../modelli/product_model.js");
const router = express.Router();
const {getProducts, getProduct, createProduct, updateProduct, deleteProduct} = require("../controllers/product_controller.js")


router.get('/', getProducts);
// Lettura prodotto API
router.get("/:id", getProduct);
// Creazione prodotto API
router.post("/", createProduct);
// Aggiornamento prodotto API
router.put("/:id", updateProduct);
// Eliminazione prodotto API
router.delete("/:id", deleteProduct);


module.exports = router;