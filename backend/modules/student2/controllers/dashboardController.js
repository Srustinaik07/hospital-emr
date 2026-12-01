const db = require("../config/db");


const getDashboardStats = (req, res) => {

    const query = `

        SELECT

        (SELECT COUNT(*) FROM patients) AS totalPatients,

        (SELECT COUNT(*)
         FROM users
         WHERE role_id = (SELECT role_id FROM roles WHERE role_name = 'Doctor')) AS totalDoctors,

        (SELECT COUNT(*)
         FROM appointments
         WHERE DATE(appointment_date) = CURDATE()
        ) AS todaysAppointments,

        (SELECT COUNT(*)
         FROM appointments
         WHERE status = 'Completed'
        ) AS completedAppointments

    `;


    db.query(

        query,

        (err, results) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    message: err.message

                });

            }


            res.json(results[0]);

        }

    );

};


module.exports = {

    getDashboardStats

};