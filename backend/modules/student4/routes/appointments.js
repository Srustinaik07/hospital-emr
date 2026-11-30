const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all appointments with patient and doctor names
router.get('/', (req, res) => {
    const sql = `
        SELECT
            a.appointment_id,
            p.first_name AS patient_name,
            d.first_name AS doctor_name,
            a.appointment_date,
            a.appointment_time,
            a.status
        FROM appointments a
        JOIN patients p ON a.patient_id = p.patient_id
        JOIN doctors d ON a.doctor_id = d.doctor_id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.json(results);
    });
});

// Add appointment
router.post('/', (req, res) => {
    const {
        patient_id,
        doctor_id,
        appointment_date,
        appointment_time
    } = req.body;

    const sql = `
        INSERT INTO appointments
        (patient_id, doctor_id, appointment_date, appointment_time)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [patient_id, doctor_id, appointment_date, appointment_time],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: 'Appointment created successfully',
                appointment_id: result.insertId
            });
        }
    );
});

module.exports = router;