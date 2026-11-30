import React, { useState } from "react";
import API from "../services/api";

function Reports() {

    const [data, setData] = useState([]);


    const getDaily = async () => {

        const response = await API.get(

            "/reports/daily"

        );

        setData(

            response.data

        );

    };



    const getMonthly = async () => {

        const response = await API.get(

            "/reports/monthly"

        );

        setData(

            response.data

        );

    };



    const getDoctorWise = async () => {

        const response = await API.get(

            "/reports/doctorwise"

        );

        setData(

            response.data

        );

    };



    return (

        <div>

            <h1>Reports</h1>



            <button onClick={getDaily}>

                Daily Report

            </button>



            <button onClick={getMonthly}>

                Monthly Report

            </button>



            <button onClick={getDoctorWise}>

                Doctor Wise Report

            </button>



            <br/>
            <br/>



            <table border="1">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Patient</th>

                        <th>Doctor</th>

                        <th>Status</th>

                    </tr>

                </thead>



                <tbody>


                    {

                        data.map(

                            (item,index)=>(


                                <tr key={index}>


                                    <td>

                                        {

                                        item.appointment_id

                                        ||

                                        index+1

                                        }

                                    </td>



                                    <td>

                                        {

                                        item.patient_id

                                        ||

                                        "-"

                                        }

                                    </td>



                                    <td>

                                        {

                                        item.doctor_id

                                        ||

                                        item.totalAppointments

                                        }

                                    </td>



                                    <td>

                                        {

                                        item.status

                                        ||

                                        "-"

                                        }

                                    </td>



                                </tr>


                            )

                        )

                    }



                </tbody>


            </table>



        </div>

    );

}

export default Reports;