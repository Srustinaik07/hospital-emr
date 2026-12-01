const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all doctors
router.get('/', (req, res) => {
    db.query('SELECT * FROM doctors', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

// Get doctor by ID
router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM doctors WHERE doctor_id = ?',
        [req.params.id],
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Database error' });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: 'Doctor not found'
                });
            }

            res.json(results[0]);
        }
    );
});

// Add doctor
router.post('/', (req, res) => {
    const {
        first_name,
        last_name,
        specialization,
        phone,
        email
    } = req.body;

    const sql = `
        INSERT INTO doctors
        (first_name, last_name, specialization, phone, email)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            first_name,
            last_name,
            specialization,
            phone,
            email
        ],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.status(201).json({
                message: 'Doctor added successfully',
                doctor_id: result.insertId
            });
        }
    );
});

// Update doctor
router.put('/:id', (req, res) => {
    const {
        first_name,
        last_name,
        specialization,
        phone,
        email
    } = req.body;

    const sql = `
        UPDATE doctors
        SET first_name=?,
            last_name=?,
            specialization=?,
            phone=?,
            email=?
        WHERE doctor_id=?
    `;

    db.query(
        sql,
        [
            first_name,
            last_name,
            specialization,
            phone,
            email,
            req.params.id
        ],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({
                message: 'Doctor updated successfully'
            });
        }
    );
});

// Delete doctor
router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM doctors WHERE doctor_id = ?',
        [req.params.id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({
                message: 'Doctor deleted successfully'
            });
        }
    );
});
// const doctorsRoutes = require('./routes/doctors');

// app.use('/doctors', doctorsRoutes);
// app.use('/api/doctors', doctorsRoutes);

module.exports = router;