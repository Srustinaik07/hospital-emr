import React, { useState } from "react";
import axios from "axios";

function MedicalHistory() {

    const [patientId, setPatientId] = useState("");
    const [history, setHistory] = useState([]);
    const [message, setMessage] = useState("");

    const fetchHistory = async () => {

        try {

            const response = await axios.get(
                `http://localhost:5000/api/visits/history/${patientId}`
            );

            setHistory(response.data.history);
            setMessage("");

        } catch (error) {

            console.log(error);

            setMessage("No Patient History Found");
            setHistory([]);
        }
    };

    return (

        <div style={{ padding: "20px" }}>

            <h2>Patient Medical History</h2>

            <input
                type="number"
                placeholder="Enter Patient ID"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
            />

            <button
                onClick={fetchHistory}
                style={{ marginLeft: "10px" }}
            >
                Get History
            </button>

            <br />
            <br />

            {message && (
                <h3>{message}</h3>
            )}

            {history.length > 0 && (

                <table border="1" cellPadding="10">

                    <thead>

                        <tr>
                            <th>Visit ID</th>
                            <th>Symptoms</th>
                            <th>Treatment</th>
                            <th>Diagnosis</th>
                            <th>Medicine</th>
                            <th>Dosage</th>
                            <th>Report</th>
                        </tr>

                    </thead>

                    <tbody>

                        {history.map((item, index) => (

                            <tr key={index}>

                                <td>{item.visit_id}</td>
                                <td>{item.symptoms}</td>
                                <td>{item.treatment_notes}</td>

                                <td>
                                    {item.diagnosis_name}
                                </td>

                                <td>
                                    {item.medicine_name}
                                </td>

                                <td>
                                    {item.dosage}
                                </td>

                                <td>
                                    {item.report_name}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>

    );
}

export default MedicalHistory;