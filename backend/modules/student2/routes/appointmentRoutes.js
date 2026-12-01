const express = require("express");

const router = express.Router();

const {
    createAppointment,
    getAllAppointments,
    updateAppointment,
    cancelAppointment
} = require("../controllers/appointmentController");


router.post("/", createAppointment);

router.get("/", getAllAppointments);

router.put("/:id", updateAppointment);

router.patch("/cancel/:id", cancelAppointment);


module.exports = router;