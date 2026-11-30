import React, { useEffect, useState } from "react";
import API from "../services/api";

function AppointmentList() {

    const [appointments, setAppointments] = useState([]);


    useEffect(() => {

        fetchAppointments();

    }, []);


    const fetchAppointments = async () => {

        try {

            const response = await API.get("/appointments");

            setAppointments(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };


    const cancelAppointment = async (id) => {

        try {

            await API.patch(

                `/appointments/cancel/${id}`

            );


            fetchAppointments();

        }

        catch (error) {

            console.log(error);

        }

    };



    return (

        <div>

            <h2>Appointments List</h2>


            <table border="1">


                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Patient</th>

                        <th>Doctor</th>

                        <th>Date</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>


                </thead>



                <tbody>


                    {

                        appointments.map(

                            (appointment) => (


                                <tr key={appointment.appointment_id}>


                                    <td>

                                        {appointment.appointment_id}

                                    </td>



                                    <td>

                                        {appointment.patient_id}

                                    </td>



                                    <td>

                                        {appointment.doctor_id}

                                    </td>



                                    <td>

                                        {appointment.appointment_date}

                                    </td>



                                    <td>

                                        {appointment.status}

                                    </td>



                                    <td>


                                        <button

                                            onClick={() =>

                                                cancelAppointment(

                                                    appointment.appointment_id

                                                )

                                            }

                                        >

                                            Cancel

                                        </button>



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


export default AppointmentList;