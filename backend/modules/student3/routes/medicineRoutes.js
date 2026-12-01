const express = require("express");

const router = express.Router();


console.log("========== MEDICINE ROUTE FILE LOADED ==========");


// TEST ROUTE

router.get("/test", (req,res)=>{

    console.log("Medicine test route called");

    res.json({

        message:"Medicine Route Working"

    });

});


// CONTROLLER

const medicineController =
require("../controllers/medicineController");


// MAIN MEDICINE API

router.get(
    "/:disease",
    medicineController.getMedicine
);



module.exports = router;