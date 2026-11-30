const db = require("../config/db");


// DAILY REPORT
const getDailyReport = (req, res) => {

    const query = `

        SELECT *

        FROM appointments

        WHERE DATE(appointment_date)=CURDATE()

    `;

    db.query(

        query,

        (err, results) => {

            if(err){

                return res.status(500).json({

                    message: err.message

                });

            }

            res.json(results);

        }

    );

};



// MONTHLY REPORT
const getMonthlyReport = (req, res) => {

    const query = `

        SELECT *

        FROM appointments

        WHERE MONTH(appointment_date)=MONTH(CURDATE())

        AND YEAR(appointment_date)=YEAR(CURDATE())

    `;


    db.query(

        query,

        (err, results) => {

            if(err){

                return res.status(500).json({

                    message: err.message

                });

            }

            res.json(results);

        }

    );

};



// DOCTOR WISE REPORT
const getDoctorWiseReport = (req, res) => {

    const query = `

        SELECT

        doctor_id,

        COUNT(*) AS totalAppointments


        FROM appointments


        GROUP BY doctor_id

    `;


    db.query(

        query,

        (err, results) => {


            if(err){

                return res.status(500).json({

                    message: err.message

                });

            }


            res.json(results);

        }

    );

};



module.exports = {

    getDailyReport,

    getMonthlyReport,

    getDoctorWiseReport

};