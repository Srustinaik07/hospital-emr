import React, { useState } from "react";
import API from "../services/api";

function AppointmentForm() {

    const [patientId, setPatientId] = useState("");
    const [doctorId, setDoctorId] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");
    const [status, setStatus] = useState("Scheduled");


    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post(

                "/appointments",

                {

                    patient_id: patientId,

                    doctor_id: doctorId,

                    appointment_date: appointmentDate,

                    status: status

                }

            );


            alert("Appointment Created Successfully");


            setPatientId("");

            setDoctorId("");

            setAppointmentDate("");

            setStatus("Scheduled");


        }

        catch (error) {

            console.log(error);

        }

    };


    return (

        <div>

            <h2>Appointment Form</h2>


            <form onSubmit={handleSubmit}>


                <input

                    type="number"

                    placeholder="Patient ID"

                    value={patientId}

                    onChange={(e) => setPatientId(e.target.value)}

                />



                <br />
                <br />



                <input

                    type="number"

                    placeholder="Doctor ID"

                    value={doctorId}

                    onChange={(e) => setDoctorId(e.target.value)}

                />


                <br />
                <br />



                <input

                    type="datetime-local"

                    value={appointmentDate}

                    onChange={(e) => setAppointmentDate(e.target.value)}

                />


                <br />
                <br />



                <select

                    value={status}

                    onChange={(e) => setStatus(e.target.value)}

                >

                    <option>Scheduled</option>

                    <option>Completed</option>

                    <option>Cancelled</option>

                </select>



                <br />
                <br />



                <button>

                    Submit

                </button>



            </form>


        </div>

    );

}


export default AppointmentForm;