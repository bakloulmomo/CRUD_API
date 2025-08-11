require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./modelli/product_model.js');
const productRoute = require("./routes/product_route.js");
const PORT = 3000;
const app = express();


// MIDDLEWARE Config
app.use(express.json()); // apre i dati in json che il frontend manda
app.use(express.urlencoded({extended: false})); // serve anche per aggiungere dati in formato  FORM URL 


//routes
app.use("/api/products", productRoute);


app.get("/", (req, res) => {
    res.send("CIAOO");
});


const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL)
.then(() => {
    console.log("Connected to DB");
    app.listen(PORT, ()=>{
        console.log("Server running on port 3000");
    });
})
.catch(() =>{
    console.log("Connessione fallita");
})