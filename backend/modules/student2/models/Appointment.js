const db = require("../config/db");

const createAppointment = (data, callback) => {

    const query = `
        INSERT INTO appointments
        (patient_id, doctor_id, appointment_date, status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        query,
        [
            data.patient_id,
            data.doctor_id,
            data.appointment_date,
            data.status
        ],
        callback
    );
};

const getAllAppointments = (callback) => {

    const query = `
        SELECT *
        FROM appointments
    `;

    db.query(query, callback);
};

module.exports = {
    createAppointment,
    getAllAppointments
};
const updateAppointment = (id, data, callback) => {

    const query = `
        UPDATE appointments
        SET appointment_date = ?,
            status = ?
        WHERE appointment_id = ?
    `;

    db.query(
        query,
        [
            data.appointment_date,
            data.status,
            id
        ],
        callback
    );

};
module.exports = {

createAppointment,

getAllAppointments,

updateAppointment

};
const cancelAppointment = (id, callback) => {

    const query = `
        UPDATE appointments
        SET status = 'Cancelled'
        WHERE appointment_id = ?
    `;

    db.query(query, [id], callback);

};
module.exports = {

    createAppointment,

    getAllAppointments,

    updateAppointment,

    cancelAppointment

};