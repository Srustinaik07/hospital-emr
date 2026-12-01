const express = require('express');
const router = express.Router();
const db = require('../db');

// Test route
router.get('/test', (req, res) => {
    res.send('Test route working');
});

// Get all patients
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM patients';

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.status(200).json(results);
    });
});

// Get patient by ID
router.get('/:id', (req, res) => {
    const sql = 'SELECT * FROM patients WHERE patient_id = ?';

    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.status(200).json(results[0]);
    });
});

// Add new patient
router.post('/', (req, res) => {
    const {
        first_name,
        last_name,
        gender,
        dob,
        blood_group,
        phone,
        email,
        address
    } = req.body;

    const sql = `
        INSERT INTO patients
        (first_name, last_name, gender, dob, blood_group, phone, email, address)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            first_name,
            last_name,
            gender,
            dob,
            blood_group,
            phone,
            email,
            address
        ],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: 'Patient added successfully',
                patient_id: result.insertId
            });
        }
    );
});
// Update patient
router.put('/:id', (req, res) => {
    const {
        first_name,
        last_name,
        gender,
        dob,
        blood_group,
        phone,
        email,
        address
    } = req.body;

    const sql = `
        UPDATE patients
        SET first_name = ?,
            last_name = ?,
            gender = ?,
            dob = ?,
            blood_group = ?,
            phone = ?,
            email = ?,
            address = ?
        WHERE patient_id = ?
    `;

    db.query(
        sql,
        [
            first_name,
            last_name,
            gender,
            dob,
            blood_group,
            phone,
            email,
            address,
            req.params.id
        ],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({
                message: 'Patient updated successfully'
            });
        }
    );
});
router.delete('/:id', (req, res) => {
    const sql = 'DELETE FROM patients WHERE patient_id = ?';

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Patient not found'
            });
        }

        res.json({
            message: 'Patient deleted successfully',
            affectedRows: result.affectedRows
        });
    });
});

module.exports = router;
