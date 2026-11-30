const express = require("express");

const router = express.Router();


const {

getDailyReport,

getMonthlyReport,

getDoctorWiseReport

}

=

require("../controllers/reportsController");



router.get(

"/daily",

getDailyReport

);



router.get(

"/monthly",

getMonthlyReport

);



router.get(

"/doctorwise",

getDoctorWiseReport

);



module.exports = router;