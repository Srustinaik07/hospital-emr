const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all bills
router.get('/', (req, res) => {
    const sql = `
        SELECT
            b.bill_id,
            p.first_name AS patient_name,
            b.amount,
            b.bill_date,
            b.payment_status
        FROM billing b
        JOIN patients p ON b.patient_id = p.patient_id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// Add bill
router.post('/', (req, res) => {
    const { patient_id, amount, bill_date, payment_status } = req.body;

    const sql = `
        INSERT INTO billing
        (patient_id, amount, bill_date, payment_status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [patient_id, amount, bill_date, payment_status],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: 'Bill created successfully',
                bill_id: result.insertId
            });
        }
    );
});

module.exports = router;