const Appointment = require("../models/Appointment");


// CREATE APPOINTMENT
const createAppointment = (req, res) => {

    const appointmentData = req.body;

    Appointment.createAppointment(

        appointmentData,

        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Error creating appointment"
                });

            }

            res.status(201).json({
                message: "Appointment created successfully"
            });

        }

    );

};



// GET ALL APPOINTMENTS
const getAllAppointments = (req, res) => {

    Appointment.getAllAppointments(

        (err, results) => {

            if (err) {

                return res.status(500).json({
                    message: "Error fetching appointments"
                });

            }

            res.json(results);

        }

    );

};



// UPDATE APPOINTMENT
const updateAppointment = (req, res) => {

    const id = req.params.id;

    const data = req.body;


    Appointment.updateAppointment(

        id,

        data,

        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Error updating appointment"
                });

            }

            res.json({
                message: "Appointment updated"
            });

        }

    );

};



// CANCEL APPOINTMENT
const cancelAppointment = (req, res) => {

    const id = req.params.id;


    Appointment.cancelAppointment(

        id,

        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Error cancelling appointment"
                });

            }

            res.json({
                message: "Appointment cancelled"
            });

        }

    );

};




// EXPORT FUNCTIONS
module.exports = {

    createAppointment,

    getAllAppointments,

    updateAppointment,

    cancelAppointment

};