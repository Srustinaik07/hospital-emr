const db = require("../db");


// GET MEDICINE BY DISEASE

exports.getMedicine = (req,res)=>{

    console.log("GET MEDICINE API CALLED");


    const disease = req.params.disease;

    console.log("Disease received:", disease);


    const sql = `
        SELECT *
        FROM medicine_master
        WHERE disease_name = ?
    `;


    db.query(
        sql,
        [disease],
        (err,results)=>{


            if(err){

                console.log("DATABASE ERROR:", err);

                return res.status(500).json({
                    message:"Database Error"
                });

            }


            console.log("Database Result:", results);


            if(results.length === 0){

                return res.status(404).json({
                    message:"Medicine Not Found"
                });

            }


            res.status(200).json(results[0]);

        }
    );

};